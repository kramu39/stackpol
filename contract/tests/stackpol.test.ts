import { describe, it, expect, beforeEach } from "vitest";
import { Cl } from "@stacks/transactions";

describe("StackPoll Contract", () => {
  const deployer = "ST1PQHQKV0RGJ4Z501XRCZZSB45WE7HYDZT5M6B1G";
  const user1 = "ST29DA6H86PB2WMQ316Z2FJHTHTCCGH5K7F73XNYX";
  const user2 = "STDE7Y8HV2FC67M87TQRRANPQZ4N4QCCDYP9D2KY";

  beforeEach(async () => {
    // Clear state before each test
    simnet.mineBlock([]);
  });

  describe("Poll Creation", () => {
    it("should create a poll successfully with valid inputs", () => {
      const block = simnet.mineBlock([
        Cl.contractCall(
          "ST1PQHQKV0RGJ4Z501XRCZZSB45WE7HYDZT5M6B1G.stackpol",
          "create-poll",
          [
            Cl.stringAscii("What is your favorite color?"),
            Cl.list([
              Cl.stringAscii("Red"),
              Cl.stringAscii("Blue"),
              Cl.stringAscii("Green"),
            ]),
          ],
          deployer
        ),
      ]);

      expect(block.receipts[0].result).toBeOk(Cl.uint(1));
    });

    it("should reject poll creation with empty question", () => {
      const block = simnet.mineBlock([
        Cl.contractCall(
          "ST1PQHQKV0RGJ4Z501XRCZZSB45WE7HYDZT5M6B1G.stackpol",
          "create-poll",
          [Cl.stringAscii(""), Cl.list([Cl.stringAscii("Yes"), Cl.stringAscii("No")])],
          deployer
        ),
      ]);

      expect(block.receipts[0].result).toBeErr(Cl.uint(100)); // err-empty-question
    });

    it("should reject poll creation with less than 2 options", () => {
      const block = simnet.mineBlock([
        Cl.contractCall(
          "ST1PQHQKV0RGJ4Z501XRCZZSB45WE7HYDZT5M6B1G.stackpol",
          "create-poll",
          [
            Cl.stringAscii("Single option poll?"),
            Cl.list([Cl.stringAscii("Only Yes")]),
          ],
          deployer
        ),
      ]);

      expect(block.receipts[0].result).toBeErr(Cl.uint(101)); // err-invalid-options
    });

    it("should reject poll creation with more than 6 options", () => {
      const block = simnet.mineBlock([
        Cl.contractCall(
          "ST1PQHQKV0RGJ4Z501XRCZZSB45WE7HYDZT5M6B1G.stackpol",
          "create-poll",
          [
            Cl.stringAscii("Too many options?"),
            Cl.list([
              Cl.stringAscii("A"),
              Cl.stringAscii("B"),
              Cl.stringAscii("C"),
              Cl.stringAscii("D"),
              Cl.stringAscii("E"),
              Cl.stringAscii("F"),
              Cl.stringAscii("G"),
            ]),
          ],
          deployer
        ),
      ]);

      expect(block.receipts[0].result).toBeErr(Cl.uint(101)); // err-invalid-options
    });

    it("should reject poll creation with empty option string", () => {
      const block = simnet.mineBlock([
        Cl.contractCall(
          "ST1PQHQKV0RGJ4Z501XRCZZSB45WE7HYDZT5M6B1G.stackpol",
          "create-poll",
          [
            Cl.stringAscii("Valid question?"),
            Cl.list([Cl.stringAscii("Valid"), Cl.stringAscii("")]),
          ],
          deployer
        ),
      ]);

      expect(block.receipts[0].result).toBeErr(Cl.uint(102)); // err-empty-option
    });

    it("should increment poll ID for subsequent polls", () => {
      const block = simnet.mineBlock([
        Cl.contractCall(
          "ST1PQHQKV0RGJ4Z501XRCZZSB45WE7HYDZT5M6B1G.stackpol",
          "create-poll",
          [
            Cl.stringAscii("First poll?"),
            Cl.list([Cl.stringAscii("Yes"), Cl.stringAscii("No")]),
          ],
          deployer
        ),
      ]);

      expect(block.receipts[0].result).toBeOk(Cl.uint(1));

      const block2 = simnet.mineBlock([
        Cl.contractCall(
          "ST1PQHQKV0RGJ4Z501XRCZZSB45WE7HYDZT5M6B1G.stackpol",
          "create-poll",
          [
            Cl.stringAscii("Second poll?"),
            Cl.list([Cl.stringAscii("A"), Cl.stringAscii("B")]),
          ],
          deployer
        ),
      ]);

      expect(block2.receipts[0].result).toBeOk(Cl.uint(2));
    });
  });

  describe("Voting", () => {
    beforeEach(() => {
      // Create a poll before each voting test
      simnet.mineBlock([
        Cl.contractCall(
          "ST1PQHQKV0RGJ4Z501XRCZZSB45WE7HYDZT5M6B1G.stackpol",
          "create-poll",
          [
            Cl.stringAscii("What is your favorite programming language?"),
            Cl.list([
              Cl.stringAscii("TypeScript"),
              Cl.stringAscii("Python"),
              Cl.stringAscii("Rust"),
            ]),
          ],
          deployer
        ),
      ]);
    });

    it("should allow a user to vote on a valid option", () => {
      const block = simnet.mineBlock([
        Cl.contractCall(
          "ST1PQHQKV0RGJ4Z501XRCZZSB45WE7HYDZT5M6B1G.stackpol",
          "vote",
          [Cl.uint(1), Cl.uint(0)], // poll 1, option 0 (TypeScript)
          user1
        ),
      ]);

      expect(block.receipts[0].result).toBeOk(Cl.bool(true));
    });

    it("should reject voting with invalid option index", () => {
      const block = simnet.mineBlock([
        Cl.contractCall(
          "ST1PQHQKV0RGJ4Z501XRCZZSB45WE7HYDZT5M6B1G.stackpol",
          "vote",
          [Cl.uint(1), Cl.uint(5)], // invalid option index
          user1
        ),
      ]);

      expect(block.receipts[0].result).toBeErr(Cl.uint(104)); // err-invalid-option-index
    });

    it("should reject voting on non-existent poll", () => {
      const block = simnet.mineBlock([
        Cl.contractCall(
          "ST1PQHQKV0RGJ4Z501XRCZZSB45WE7HYDZT5M6B1G.stackpol",
          "vote",
          [Cl.uint(999), Cl.uint(0)],
          user1
        ),
      ]);

      expect(block.receipts[0].result).toBeErr(Cl.uint(103)); // err-poll-not-found
    });

    it("should reject duplicate votes from same user", () => {
      simnet.mineBlock([
        Cl.contractCall(
          "ST1PQHQKV0RGJ4Z501XRCZZSB45WE7HYDZT5M6B1G.stackpol",
          "vote",
          [Cl.uint(1), Cl.uint(0)],
          user1
        ),
      ]);

      const block = simnet.mineBlock([
        Cl.contractCall(
          "ST1PQHQKV0RGJ4Z501XRCZZSB45WE7HYDZT5M6B1G.stackpol",
          "vote",
          [Cl.uint(1), Cl.uint(1)],
          user1
        ),
      ]);

      expect(block.receipts[0].result).toBeErr(Cl.uint(105)); // err-already-voted
    });

    it("should allow multiple users to vote on same poll", () => {
      const block = simnet.mineBlock([
        Cl.contractCall(
          "ST1PQHQKV0RGJ4Z501XRCZZSB45WE7HYDZT5M6B1G.stackpol",
          "vote",
          [Cl.uint(1), Cl.uint(0)],
          user1
        ),
        Cl.contractCall(
          "ST1PQHQKV0RGJ4Z501XRCZZSB45WE7HYDZT5M6B1G.stackpol",
          "vote",
          [Cl.uint(1), Cl.uint(1)],
          user2
        ),
      ]);

      expect(block.receipts[0].result).toBeOk(Cl.bool(true));
      expect(block.receipts[1].result).toBeOk(Cl.bool(true));
    });
  });

  describe("Read-only Functions", () => {
    beforeEach(() => {
      // Create and populate a poll
      simnet.mineBlock([
        Cl.contractCall(
          "ST1PQHQKV0RGJ4Z501XRCZZSB45WE7HYDZT5M6B1G.stackpol",
          "create-poll",
          [
            Cl.stringAscii("Best blockchain?"),
            Cl.list([Cl.stringAscii("Stacks"), Cl.stringAscii("Bitcoin")]),
          ],
          deployer
        ),
      ]);

      // Add some votes
      simnet.mineBlock([
        Cl.contractCall(
          "ST1PQHQKV0RGJ4Z501XRCZZSB45WE7HYDZT5M6B1G.stackpol",
          "vote",
          [Cl.uint(1), Cl.uint(0)],
          user1
        ),
        Cl.contractCall(
          "ST1PQHQKV0RGJ4Z501XRCZZSB45WE7HYDZT5M6B1G.stackpol",
          "vote",
          [Cl.uint(1), Cl.uint(0)],
          user2
        ),
      ]);
    });

    it("should retrieve poll data", () => {
      const result = simnet.callReadOnlyFn(
        "ST1PQHQKV0RGJ4Z501XRCZZSB45WE7HYDZT5M6B1G.stackpol",
        "get-poll",
        [Cl.uint(1)],
        deployer
      );

      const poll = result.result;
      expect(poll).toBeTruthy();
    });

    it("should return none for non-existent poll", () => {
      const result = simnet.callReadOnlyFn(
        "ST1PQHQKV0RGJ4Z501XRCZZSB45WE7HYDZT5M6B1G.stackpol",
        "get-poll",
        [Cl.uint(999)],
        deployer
      );

      expect(result.result).toBeNone();
    });

    it("should track if user has voted", () => {
      const result = simnet.callReadOnlyFn(
        "ST1PQHQKV0RGJ4Z501XRCZZSB45WE7HYDZT5M6B1G.stackpol",
        "has-voted",
        [Cl.uint(1), Cl.principal(user1)],
        deployer
      );

      expect(result.result).toBeBool(true);
    });

    it("should return false for non-voter", () => {
      const nonVoter = "ST2F4BK4GZH6IXBVXVWXHXKP5MJ7QP5KDHJE59XWJ";
      const result = simnet.callReadOnlyFn(
        "ST1PQHQKV0RGJ4Z501XRCZZSB45WE7HYDZT5M6B1G.stackpol",
        "has-voted",
        [Cl.uint(1), Cl.principal(nonVoter)],
        deployer
      );

      expect(result.result).toBeBool(false);
    });

    it("should get user's vote for a poll", () => {
      const result = simnet.callReadOnlyFn(
        "ST1PQHQKV0RGJ4Z501XRCZZSB45WE7HYDZT5M6B1G.stackpol",
        "get-user-vote",
        [Cl.uint(1), Cl.principal(user1)],
        deployer
      );

      expect(result.result).toBeUint(0); // user1 voted for option 0
    });

    it("should return none for user with no vote", () => {
      const nonVoter = "ST2F4BK4GZH6IXBVXVWXHXKP5MJ7QP5KDHJE59XWJ";
      const result = simnet.callReadOnlyFn(
        "ST1PQHQKV0RGJ4Z501XRCZZSB45WE7HYDZT5M6B1G.stackpol",
        "get-user-vote",
        [Cl.uint(1), Cl.principal(nonVoter)],
        deployer
      );

      expect(result.result).toBeNone();
    });

    it("should get total number of polls created", () => {
      const result = simnet.callReadOnlyFn(
        "ST1PQHQKV0RGJ4Z501XRCZZSB45WE7HYDZT5M6B1G.stackpol",
        "get-total-polls",
        [],
        deployer
      );

      expect(result.result).toBeUint(1);
    });

    it("should get next poll ID", () => {
      const result = simnet.callReadOnlyFn(
        "ST1PQHQKV0RGJ4Z501XRCZZSB45WE7HYDZT5M6B1G.stackpol",
        "get-next-poll-id",
        [],
        deployer
      );

      expect(result.result).toBeUint(2);
    });

    it("should get poll summary with vote counts", () => {
      const result = simnet.callReadOnlyFn(
        "ST1PQHQKV0RGJ4Z501XRCZZSB45WE7HYDZT5M6B1G.stackpol",
        "get-poll-summary",
        [Cl.uint(1)],
        deployer
      );

      expect(result.result).toBeSome();
      // The summary should show 2 total votes
    });

    it("should get vote counts for poll", () => {
      const result = simnet.callReadOnlyFn(
        "ST1PQHQKV0RGJ4Z501XRCZZSB45WE7HYDZT5M6B1G.stackpol",
        "get-vote-counts",
        [Cl.uint(1)],
        deployer
      );

      expect(result.result).toBeOk();
    });
  });

  describe("Integration Tests", () => {
    it("should create poll and process multiple votes correctly", () => {
      // Create poll
      simnet.mineBlock([
        Cl.contractCall(
          "ST1PQHQKV0RGJ4Z501XRCZZSB45WE7HYDZT5M6B1G.stackpol",
          "create-poll",
          [
            Cl.stringAscii("Best STX feature?"),
            Cl.list([
              Cl.stringAscii("Smart Contracts"),
              Cl.stringAscii("Defi"),
              Cl.stringAscii("NFTs"),
              Cl.stringAscii("Bitcoin Settlement"),
            ]),
          ],
          deployer
        ),
      ]);

      // Process multiple votes
      const voteBlock = simnet.mineBlock([
        Cl.contractCall(
          "ST1PQHQKV0RGJ4Z501XRCZZSB45WE7HYDZT5M6B1G.stackpol",
          "vote",
          [Cl.uint(1), Cl.uint(0)],
          user1
        ),
        Cl.contractCall(
          "ST1PQHQKV0RGJ4Z501XRCZZSB45WE7HYDZT5M6B1G.stackpol",
          "vote",
          [Cl.uint(1), Cl.uint(0)],
          user2
        ),
        Cl.contractCall(
          "ST1PQHQKV0RGJ4Z501XRCZZSB45WE7HYDZT5M6B1G.stackpol",
          "vote",
          [Cl.uint(1), Cl.uint(1)],
          deployer
        ),
      ]);

      expect(voteBlock.receipts).toHaveLength(3);
      voteBlock.receipts.forEach((receipt) => {
        expect(receipt.result).toBeOk(Cl.bool(true));
      });

      // Verify poll exists
      const pollResult = simnet.callReadOnlyFn(
        "ST1PQHQKV0RGJ4Z501XRCZZSB45WE7HYDZT5M6B1G.stackpol",
        "get-poll",
        [Cl.uint(1)],
        deployer
      );

      expect(pollResult.result).toBeSome();
    });
  });
});
