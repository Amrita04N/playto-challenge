// Mock users
const USERS = {
  u1: { id: "u1", username: "alice_dev", avatarUrl: "https://picsum.photos/seed/u1/100/100" },
  u2: { id: "u2", username: "bob_builder", avatarUrl: "https://picsum.photos/seed/u2/100/100" },
  u3: { id: "u3", username: "charlie_ai", avatarUrl: "https://picsum.photos/seed/u3/100/100" },
  u4: { id: "u4", username: "diana_ds", avatarUrl: "https://picsum.photos/seed/u4/100/100" },
  me: { id: "me", username: "guest_user", avatarUrl: "https://picsum.photos/seed/me/100/100" },
};

const NOW = Date.now();
const ONE_HOUR = 3600 * 1000;

const VoteType = {
  POST: 5,
  COMMENT: 1,
};

const POSTS = [
  {
    id: "p1",
    authorId: "u1",
    content:
      "Just shipped the new leaderboard logic using a rolling window aggregation. It's O(n) but fast enough for our scale.",
    timestamp: NOW - 2 * ONE_HOUR,
    likeCount: 12,
    commentCount: 5,
    likedByCurrentUser: false,
  },
  {
    id: "p2",
    authorId: "u3",
    content:
      "Unpopular opinion: AI writes better SQL than most juniors, but terrible specific business logic.",
    timestamp: NOW - 5 * ONE_HOUR,
    likeCount: 45,
    commentCount: 12,
    likedByCurrentUser: true,
  },
];

const RAW_COMMENTS = [
  {
    id: "c1",
    postId: "p1",
    parentId: null,
    authorId: "u2",
    content: "Did you handle timezone cases?",
    timestamp: NOW - 1.9 * ONE_HOUR,
    likeCount: 3,
    likedByCurrentUser: false,
  },
];

const KARMA_LOGS = [];

const seedLogs = () => {
  for (let i = 0; i < 12; i++) {
    KARMA_LOGS.push({
      id: `k_${i}`,
      userId: "u1",
      amount: VoteType.POST,
      sourceId: "p1",
      sourceType: "post",
      timestamp: NOW,
    });
  }
};

seedLogs();

const buildCommentTree = (comments, parentId = null) => {
  return comments
    .filter((c) => c.parentId === parentId)
    .map((c) => ({
      ...c,
      children: buildCommentTree(comments, c.id),
    }));
};

const INITIAL_STATE = {
  currentUser: USERS.me,
  users: USERS,
  posts: POSTS,
  comments: {
    p1: buildCommentTree(RAW_COMMENTS.filter((c) => c.postId === "p1")),
  },
  karmaLogs: KARMA_LOGS,
};

export const getInitialState = () =>
  new Promise((resolve) => {
    setTimeout(
      () => resolve(JSON.parse(JSON.stringify(INITIAL_STATE))),
      300
    );
  });

export const calculateLeaderboard = (logs) => {
  const cutoff = Date.now() - 24 * 60 * 60 * 1000;
  const scores = {};

  logs.forEach((log) => {
    if (log.timestamp > cutoff) {
      scores[log.userId] =
        (scores[log.userId] || 0) + log.amount;
    }
  });

  return Object.entries(scores)
    .map(([uid, score]) => ({
      user: USERS[uid],
      score,
    }))
    .sort((a, b) => b.score - a.score);
};

export { VoteType };
