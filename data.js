const PHASES = [
  {
    id: "p1",
    title: "Phase 1 — Exam Survival",
    subtitle: "May 8 – 19",
    color: "#f5d87e",
    weeks: [
      {
        label: "Exam Survival Mode",
        date: "May 8 – 19",
        chip: "🌙 Low Intensity",
        chipColor: { bg: "rgba(245,216,126,0.15)", color: "#f5d87e" },
        dsa: [
          "Strings – KMP algorithm",
          "Strings – Rabin-Karp",
          "Palindrome partitioning",
          "Group anagrams",
          "Longest repeating substring",
          "1 Easy/Medium problem/day (exam week)"
        ],
        core: [
          "Revise LL basics (30 min sessions)",
          "Stay warm – no pressure"
        ]
      }
    ]
  },
  {
    id: "p2",
    title: "Phase 2 — Foundation Blitz",
    subtitle: "May 20 – June 16",
    color: "#93c9b8",
    weeks: [
      {
        label: "Week 1 – Linked List Completion",
        date: "May 20 – 26",
        chip: "🔗 LL + OS",
        chipColor: { bg: "rgba(147,201,184,0.15)", color: "#93c9b8" },
        dsa: [
          "Palindrome check in LL",
          "Segregate odd/even nodes",
          "Sort LL (merge sort)",
          "Sort 0s, 1s, 2s in LL",
          "Intersection of Y-shaped LL",
          "Add 1 to a LL number",
          "Add two numbers (LL)",
          "Flattening a LL",
          "Clone LL with random pointer",
          "Delete all occurrences in DLL",
          "Find pairs with sum in DLL",
          "Remove duplicates from sorted DLL"
        ],
        core: [
          "OS – Processes vs Threads",
          "CPU Scheduling algorithms",
          "Context switching & PCB",
          "OS notes: first pass"
        ]
      },
      {
        label: "Week 2 – Binary Trees Deep Dive",
        date: "May 27 – June 2",
        chip: "🌳 BT + OS",
        chipColor: { bg: "rgba(147,201,184,0.15)", color: "#93c9b8" },
        dsa: [
          "LCA – all variants",
          "Maximum path sum",
          "Vertical order traversal",
          "Top view of binary tree",
          "Bottom view of binary tree",
          "Boundary traversal",
          "Zigzag level order",
          "Symmetric tree check",
          "Root-to-leaf paths (all)",
          "Serialize & Deserialize BT",
          "Burn a binary tree",
          "Morris traversal (inorder & preorder)",
          "Count nodes in complete tree"
        ],
        core: [
          "OS – Deadlock (4 conditions, Banker's algo)",
          "Memory management – paging & segmentation",
          "Virtual memory & page replacement algos",
          "OS notes: second pass"
        ]
      },
      {
        label: "Week 3 – BST + Graphs Basics",
        date: "June 3 – 9",
        chip: "🕸️ BST + Graphs + DBMS",
        chipColor: { bg: "rgba(126,200,227,0.15)", color: "#7ec8e3" },
        dsa: [
          "Validate BST",
          "Kth smallest element in BST",
          "Kth largest element in BST",
          "LCA in BST",
          "Inorder successor & predecessor",
          "Convert to Greater Sum Tree",
          "Two Sum in BST",
          "Delete node in BST",
          "Graph BFS",
          "Graph DFS",
          "Number of islands",
          "Rotting oranges",
          "Word ladder",
          "Cycle detection – undirected",
          "Cycle detection – directed",
          "Topological sort – Kahn's algo",
          "Topological sort – DFS",
          "Bipartite check"
        ],
        core: [
          "DBMS – ACID properties",
          "Transactions & concurrency",
          "Normalization (1NF to BCNF)",
          "Indexing – B/B+ trees"
        ]
      },
      {
        label: "Week 4 – Advanced Graphs + Backtracking",
        date: "June 10 – 16",
        chip: "🎯 Graphs + Recursion + DBMS",
        chipColor: { bg: "rgba(126,200,227,0.15)", color: "#7ec8e3" },
        dsa: [
          "Dijkstra's algorithm",
          "Bellman-Ford algorithm",
          "Floyd Warshall",
          "Prim's MST",
          "Kruskal's MST",
          "Bridges in graph",
          "Articulation points",
          "Kosaraju SCC",
          "Flood fill variants",
          "Subsets (power set)",
          "Permutations",
          "Combinations",
          "N-Queens problem",
          "Sudoku solver",
          "Rat in a maze",
          "Word break (backtracking)",
          "Palindrome partitioning (backtracking)"
        ],
        core: [
          "DBMS – SQL: 30-40 queries on LeetCode",
          "Joins (all types), Triggers, Views",
          "Sharding vs Replication",
          "DBMS notes complete"
        ]
      }
    ]
  },
  {
    id: "p3",
    title: "Phase 3 — Advanced & Core Deep Dive",
    subtitle: "June 17 – July 7",
    color: "#b8aee8",
    weeks: [
      {
        label: "Week 5 – Dynamic Programming I",
        date: "June 17 – 23",
        chip: "⚡ DP Part 1 + OOPS",
        chipColor: { bg: "rgba(184,174,232,0.15)", color: "#b8aee8" },
        dsa: [
          "Fibonacci (memoization + tabulation)",
          "Climbing stairs",
          "House robber I & II",
          "0/1 Knapsack",
          "Subset sum",
          "Partition equal subset sum",
          "Count subsets with given sum",
          "Unbounded knapsack",
          "Coin change (min coins)",
          "Coin change II (ways)",
          "Rod cutting",
          "LCS – Longest Common Subsequence",
          "Print LCS",
          "Longest palindromic subsequence",
          "Min insertions to make palindrome",
          "Edit distance"
        ],
        core: [
          "OOPS – All 4 pillars with code examples",
          "SOLID principles basics",
          "Virtual functions & vtable",
          "Design patterns: Singleton, Factory, Observer"
        ]
      },
      {
        label: "Week 6 – Dynamic Programming II",
        date: "June 24 – 30",
        chip: "🔥 DP Part 2 + CN",
        chipColor: { bg: "rgba(184,174,232,0.15)", color: "#b8aee8" },
        dsa: [
          "LIS – Longest Increasing Subsequence",
          "Russian doll envelopes",
          "Box stacking problem",
          "Unique paths (grid DP)",
          "Minimum path sum",
          "Triangle (min path)",
          "Cherry pickup",
          "Word break (DP)",
          "Regex / Wildcard matching",
          "Distinct subsequences",
          "Diameter of binary tree (DP)",
          "Max path sum tree (DP)",
          "House robber III (tree DP)",
          "Matrix chain multiplication",
          "Burst balloons",
          "Boolean parenthesization"
        ],
        core: [
          "CN – OSI vs TCP/IP model",
          "TCP vs UDP deep dive",
          "HTTP / HTTPS / DNS / DHCP",
          "IP addressing & subnetting",
          "Routing basics & sliding window protocol"
        ]
      },
      {
        label: "Week 7 – Heaps, Tries, Greedy, Bit, Window",
        date: "July 1 – 7",
        chip: "💎 Mixed Advanced",
        chipColor: { bg: "rgba(240,166,202,0.15)", color: "#f0a6ca" },
        dsa: [
          "Kth largest element (Heap)",
          "Merge K sorted arrays/lists",
          "Top K frequent elements",
          "Median in data stream",
          "Implement Trie",
          "Prefix search & autocomplete",
          "Word search II (Trie)",
          "Activity selection (Greedy)",
          "Job sequencing",
          "Fractional knapsack",
          "Minimum platforms",
          "Meeting rooms II",
          "Jump game I & II",
          "Single number I, II, III",
          "Counting bits",
          "Power of two (bit)",
          "XOR subset problems",
          "Max sum subarray of size K",
          "Longest substring without repeating",
          "Minimum window substring",
          "Max consecutive ones III"
        ],
        core: [
          "OS revision – full notes pass",
          "DBMS revision – full notes pass",
          "Make cheat sheets for each subject"
        ]
      }
    ]
  },
  {
    id: "p4",
    title: "Phase 4 — Company-Specific Intensive",
    subtitle: "July 8 – 31",
    color: "#f0a6ca",
    weeks: [
      {
        label: "Week 8 – Advanced + Archive Start",
        date: "July 8 – 14",
        chip: "🏦 Goldman + CRED begins",
        chipColor: { bg: "rgba(240,166,202,0.15)", color: "#f0a6ca" },
        dsa: [
          "Search in rotated sorted array",
          "Aggressive cows (BS)",
          "Allocate minimum pages (BS)",
          "Painter's partition problem",
          "Median of 2 sorted arrays",
          "Peak element (BS)",
          "LRU Cache implementation",
          "LFU Cache implementation",
          "Largest rectangle in histogram",
          "Maximal rectangle (matrix)",
          "Sliding window maximum",
          "Implement queue using stack",
          "Goldman Sachs archive – 10 problems",
          "CRED archive – 8 problems"
        ],
        core: [
          "Quick revision: OS (1 hr/day)",
          "Quick revision: DBMS (1 hr/day)",
          "Quick revision: OOPS & CN (1 hr/day)"
        ]
      },
      {
        label: "Week 9 – Company Intensive + Aptitude",
        date: "July 15 – 21",
        chip: "🎯 Mocks + Archives",
        chipColor: { bg: "rgba(244,162,97,0.15)", color: "#f4a261" },
        dsa: [
          "Goldman Sachs previous year – 15 problems",
          "CRED previous year – 12 problems",
          "Re-solve 10 marked-for-revision problems"
        ],
        core: [
          "Aptitude: 1 hr/day – numerical + logical",
          "Goldman puzzles (Brainstellar daily)",
          "Probability problems – 20 total",
          "Mock interview #1 (Pramp/friend)",
          "Mock interview #2 (Pramp/friend)",
          "Read 2-3 Goldman/CRED interview experiences"
        ]
      },
      {
        label: "Week 10 – Final Revision + System Design",
        date: "July 22 – 31",
        chip: "🚀 Launch Ready",
        chipColor: { bg: "rgba(244,162,97,0.15)", color: "#f4a261" },
        dsa: [
          "Re-solve 50 marked problems from all topics",
          "2 random LeetCode mediums/day",
          "System Design: URL shortener",
          "System Design: Parking lot",
          "System Design: Elevator system",
          "DB schema design basics",
          "Caching & load balancing concepts"
        ],
        core: [
          "Read interview experiences (2-3/day)",
          "Prepare 5-6 behavioral stories (STAR format)",
          "Mock interview #3, #4 – record yourself",
          "Aptitude: 10 full practice tests total",
          "Goldman probability problems – 20 done",
          "Projects: add READMEs + deploy on Render"
        ]
      }
    ]
  }
];

const DSA_SUMMARY = [
  { topic: "Arrays", status: "strong", done: 25, target: 40 },
  { topic: "Strings", status: "mod", done: 12, target: 30 },
  { topic: "Linked List", status: "mod", done: 15, target: 30 },
  { topic: "Binary Trees", status: "basic", done: 15, target: 45 },
  { topic: "BST", status: "none", done: 0, target: 15 },
  { topic: "Graphs", status: "none", done: 0, target: 35 },
  { topic: "Recursion / Backtracking", status: "none", done: 2, target: 20 },
  { topic: "Dynamic Programming", status: "none", done: 0, target: 50 },
  { topic: "Greedy", status: "none", done: 0, target: 12 },
  { topic: "Heaps", status: "none", done: 0, target: 12 },
  { topic: "Tries", status: "none", done: 0, target: 8 },
  { topic: "Bit Manipulation", status: "none", done: 0, target: 10 },
  { topic: "Sliding Window", status: "none", done: 0, target: 12 },
  { topic: "Stack / Queue", status: "basic", done: 5, target: 15 },
  { topic: "Binary Search", status: "basic", done: 4, target: 15 },
];
