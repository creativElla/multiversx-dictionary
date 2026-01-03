import React, { useState, useMemo } from 'react';
import { Search, Github, Twitter, ChevronRight, Book, Zap, Layers, Clock, Network, Fuel } from 'lucide-react';
const dictionaryData = {
 'A': [
    {
      id: 1,
      term: 'Adaptive State Sharding',
      definition: "Adaptive State Sharding is MultiversX's unique network partitioning mechanism, it splits the blockchain state, transactions, and network into multiple parallel shards and adjusts them based on current usage and node availability. It's a core scalability layer that lets the network grow without sacrificing decentralization or performance.",
      whyCare: "It solves the scalability problem related to traditional blockchains. Instead of every validator processing all transactions, the network is divided into independently operating shards that share the overall state. The \"adaptive\" part means shards can merge or split based on actual load so the network isn't stuck with a fixed number of shards if demand spikes or drops. This enables high throughput as the ecosystem scales.",
      whatWrong: "Misunderstanding this can lead developers to assume all state and transactions live in one place leading to incorrect assumptions about transaction ordering, cross-shard execution patterns, and performance expectations. Inadequate handling of cross-shard state can introduce errors in state transition or delay issues if the code assumes a single execution model."
    },
    {
      id: 2,
      term: 'API (Application Programming Interface)',
      definition: "An API in the MultiversX ecosystem is the interface layer a set of REST or WebSocket endpoints that developers use to interact with the blockchain without running a full node. It surfaces data like account states, transactions, blocks, and events so apps, explorers, dashboards, and tools can consume on-chain data efficiently.",
      whyCare: "Blockchains are complex internal systems. The API simplifies that complexity by abstracting node internals and exposing useful, reliable, cached, and documented access points for developers to build UIs, integrations, analytics dashboards, bots, and other tooling. Without APIs, developers would have to integrate with raw node protocols, which is slow, error-prone, and resource intensive.",
      whatWrong: "Common pitfalls include relying on undocumented endpoints, ignoring rate limits, or assuming cached responses are always real-time, leading to stale data or request throttling. Misusing the API (e.g querying at high frequency without caching) can also hit limits and disrupt app behavior."
    },
    {
      id: 3,
      term: 'ApiBlock',
      definition: "ApiBlock is the version of a blockchain block that the MultiversX API shows to the public. like a frontend, it summarizes the block so developers can see the important information without digging into the blockchain's internal details.",
      whyCare: "The actual blockchain block data (fields like internal hashes and consensus state) can be heavyweight and complex. ApiBlock wraps these into a simplified, consistent layout for dashboards, explorers, client apps, and analytics tooling ensuring they get what they need without dealing with protocol internals or breaking with minor chain changes.",
      whatWrong: "Assuming ApiBlock reflects all internal data exactly can mislead developers. Some fields are outdated but still included for compatibility (especially around Supernova changes). Misinterpretation can lead to incorrect app logic, like trusting deprecated fields or ignoring nuanced execution results."
    },
    {
      id: 4,
      term: 'Asynchronous Execution',
      definition: "Asynchronous Execution in blockchain means operations (like cross-shard contract calls or transaction execution steps) proceed independently of the main consensus ordering, allowing work to happen in parallel without stalling the entire network for each action.",
      whyCare: "Synchronous execution waiting on each step in a strict sequence strongly restricts speed and the ability to handle more users. Asynchronous models let parts of the system (validators, shards, contract calls) make progress independently, which improves performance and enables cross-shard coordination without causing a delay on global state ordering.",
      whatWrong: "If a developer assumes all operations occur in strict order as in a single-threaded system, they might incorrectly sequence logic, misread state, or mishandle cross-shard events. For example, assuming contract results are immediately available on another shard can lead to race conditions or invalid state transitions in code logic."
    },
    {
      id: 5,
      term: 'Atomic Composability',
      definition: "Atomic Composability is the capability within a blockchain or application framework to execute a multi-step operation as a single, indivisible unit meaning either all steps succeed or none do. It combines the principles of atomicity (all-or-nothing execution) and composability (modular, interoperable actions).",
      whyCare: "Blockchain often needs complex transactions coordinating multiple contract calls or cross-protocol interactions. Without atomic composability, partial successes could leave inconsistent state or stranded assets. Atomic composability ensures dependable, failure-safe operation for complex DeFi flows, flash loans, or multi-contract interactions.",
      whatWrong: "Assuming atomic composability where none exists can lead to buggy contract logic for example, unhandled partial application of state changes that lead to inconsistent balances, stuck funds, or exploitable conditions. Developers must explicitly design flows that either embrace atomic patterns or handle partial outcomes safely."
    }
  ],
  'B': [
    {
      id: 6,
      term: 'Bandwidth',
      definition: "In the context of blockchain and MultiversX, bandwidth refers to the capacity of the network to transmit data how much information (transactions, blocks, messages) can be sent across validators and nodes per unit time. This isn't a fixed numeric limit like an internet connection's Mbps, but an idea-based measure that scales with node resources, sharding, and protocol efficiency.",
      whyCare: "Blockchain is basically a distributed data propagation system. Bandwidth matters because every validator and shard must share transaction proposals, execution results, votes, and state commitments across the network. Higher effective bandwidth means faster propagation, tighter consensus, and improved finality, especially critical in upgrades like Supernova that push toward sub-second block times and massive throughput.",
      whatWrong: "Developers who assume unlimited bandwidth can misdesign systems that overflow node buffers, lead to slow propagation under load, or create bottlenecks between shards. For example, pushing large contract logs or unnecessary data across shards can delay consensus rounds or spike propagation times, hurting latency and throughput."
    },
    {
      id: 7,
      term: 'Barnard',
      definition: "Barnard is the v1.10 protocol upgrade on MultiversX that introduces on-chain governance, developer tooling improvements, and refined economic and execution parameters and serves as a major stepping stone toward the Supernova upgrade.",
      whyCare: "After Andromeda accelerated finality and cross-shard execution, Barnard formalizes governance and developer quality-of-life changes that prepare the chain for Supernova's major architecture shifts. It transfers proposal mechanics on-chain, reduces artificial execution penalties, unlocks millisecond timing hooks, and streamlines gas economics all to empower builders and decentralize decision-making.",
      whatWrong: "Seeing Barnard as just a \"gas tweak update\" can lead developers to under-prepare for integration changes. For example, assuming pre-Barnard gas penalties (10× factor) or off-chain governance mechanics still apply post-upgrade can break simulation tools, contract testing logic, or automated flows, causing unexpected execution outcomes or higher costs."
    },
    {
      id: 8,
      term: 'Base Execution Result',
      definition: "The Base Execution Result is the core data structure that captures the outcome of executing a transaction or contract call within MultiversX. In the Supernova context, execution results can be notarized into block headers after consensus rather than before, and BaseExecutionResult becomes the canon representation of what happened when the VM ran the transaction.",
      whyCare: "Blockchain execution needs a formal, reproducible record of things like state changes, gas consumed, events emitted, and smart contract output. The Base Execution Result standardizes this so that nodes, indexers, and APIs can interpret results consistently especially when shifting toward asynchronous execution and later notarization in headers under Supernova.",
      whatWrong: "Confusing the Base Execution Result with raw internal VM logs or assuming immediate consensus embedding can lead to failed state tracking or misaligned client logic. If you parse execution outcomes incorrectly, you might display wrong UI states, miscalculate balance changes, or misinterpret contract events."
    },
    {
      id: 9,
      term: 'Battle of Nodes',
      definition: "Battle of Nodes is a community-wide, competitive stress testing event designed to put the upcoming Supernova upgrade through real scenarios. Validators, developers, infrastructure providers, and users participate in tracks that generate load, validate protocol behavior, and capture performance insights all while competing for prizes.",
      whyCare: "Supernova represents a significant shift in block timing, execution flow, and network performance. A public competition like Battle of Nodes creates meaningful, distributed pressure on nodes and infrastructure, surfaces edge cases before mainnet activation, and builds confidence across the ecosystem in protocol stability and readiness.",
      whatWrong: "If teams treat this as just a \"hackathon\" or casual event, they'll miss the real purpose: engineered stress and data collection. Failing to report nuanced anomalies, misconfiguring Supernova node builds, or not testing under load can lead to false confidence or overlooked weaknesses in consensus propagation, shard sync, or execution under duress."
    },
    {
      id: 10,
      term: 'BLS (Boneh-Lynn-Shacham)',
      definition: "BLS is a cryptographic signature scheme (named after Boneh, Lynn, and Shacham) used for efficient multi-signature aggregation in distributed systems. MultiversX uses BLS within its Secure Proof of Stake consensus to allow validators to collectively sign blocks with compact, aggregate proofs.",
      whyCare: "Traditional signature schemes require collecting and verifying many individual signatures which gets heavy at scale. BLS lets many validators sign a block and combine all those signatures into one small aggregated signature that's easy to verify. This compresses communication, reduces overhead, speeds consensus, and simplifies block verification.",
      whatWrong: "Misunderstanding BLS can lead developers to build verification logic or tooling that doesn't handle aggregated signatures properly. For example, trying to validate individual signatures separately or assuming non-BLS verification flows will break consensus logic leading to failed validations or incorrect trust assumptions."
    },
    {
      id: 11,
      term: 'Block',
      definition: "A block is the fundamental container in the MultiversX blockchain that groups together transactions, execution results, and references to previous blocks. It represents a single step forward in the chain's history and is produced by validators during consensus rounds.",
      whyCare: "Blocks batch transactions so the network can: Order state changes, Reach consensus efficiently, Provide a verifiable history of execution. Without blocks, the chain would be a chaotic stream of unrelated operations with no agreed ordering.",
      whatWrong: "If developers think of a block as just \"a list of transactions,\" they miss its role in finality, execution separation, and notarization (especially post-Supernova). This can cause incorrect assumptions about when state changes are visible, finalized, or safe to rely on."
    },
    {
      id: 12,
      term: 'Block Finalization',
      definition: "Block finalization is the process by which a block becomes irreversible meaning it can no longer be reverted or replaced by an alternative chain. Once finalized, the block and its state changes are considered permanent.",
      whyCare: "Finalization gives users and applications certainty. Payments, contract executions, and state updates need a point after which they are safe to act upon (e.g., releasing funds, updating UIs, triggering off-chain logic). Supernova optimizes this to achieve sub-second finality.",
      whatWrong: "Assuming a block is finalized the moment it's produced can lead to race conditions and false confirmations. Apps might react to blocks that are still provisional, causing inconsistent state, premature settlements, or incorrect UX behavior."
    },
    {
      id: 13,
      term: 'Block Header',
      definition: "The block header is the metadata section of a block. It contains compact but critical information such as hashes, timestamps, shard identifiers, consensus signatures, and references needed to validate the block without replaying all transactions.",
      whyCare: "Headers allow: Lightweight verification, Fast block propagation, Efficient consensus checks. In Supernova, headers play an even larger role by carrying execution result references and enabling faster finality without bloating block payloads.",
      whatWrong: "If developers treat the header as static or insignificant, they may miss protocol changes where fields are repurposed, deprecated, or extended (as seen in Supernova). Misreading header fields can break indexers, explorers, or client-side validation logic."
    },
    {
      id: 14,
      term: 'Block Nonce',
      definition: "The block nonce is a unique sequential identifier assigned to each block within a shard. It strictly increases over time and represents the block's position in that shard's chain.",
      whyCare: "Nonces provide: Clear ordering of blocks, An easy way to reference block height, A mechanism for detecting missing or skipped blocks. They are essential for synchronization, validation, and historical queries.",
      whatWrong: "Assuming block nonces are global (instead of shard-specific) it can cause incorrect indexing or state reconstruction. Mixing nonce logic across shards or confusing it with timestamps can lead to faulty assumptions about ordering or finality."
    },
    {
      id: 15,
      term: 'Block Propagation',
      definition: "Block propagation is the process by which newly created blocks are distributed across validators and nodes in the network so everything stays in sync.",
      whyCare: "Fast, reliable propagation is critical for: Tight consensus rounds, Low latency, High throughput. Supernova's design places heavy emphasis on optimized propagation to support sub-second finality without overwhelming the network.",
      whatWrong: "Ignoring propagation constraints can lead developers to underestimate latency, especially under load. Poor assumptions about propagation speed can cause timing bugs, consensus delays, or false expectations about when data becomes globally visible."
    },
    {
      id: 16,
      term: 'Block Round',
      definition: "A block round is the sequential consensus round number within an epoch. Each round represents a new opportunity for validators to propose, vote on, and agree upon a block.",
      whyCare: "Consensus isn't a one-shot action. Rounds provide structured retries and coordination when blocks aren't produced instantly (due to network delays, leader issues, or validator availability). They ensure progress without ambiguity.",
      whatWrong: "Confusing block rounds with block nonces or timestamps can break assumptions about ordering and finality. Developers might incorrectly infer that a higher round always means a later block in history, which is not guaranteed across shards or failed rounds."
    },
    {
      id: 17,
      term: 'Block Slot',
      definition: "A block slot is the time window allocated for producing a block. Each slot corresponds to a fixed duration during which a designated validator is expected to propose a block.",
      whyCare: "Slots enforce temporal discipline in the network. They prevent validators from racing uncontrollably and give the consensus mechanism predictable timing which is needed for throughput, fairness, and finality, especially as Supernova pushes block times down.",
      whatWrong: "Assuming slots are flexible or ignoring their duration can cause timing bugs. For example, systems that assume blocks can appear \"at any moment\" may fail under tight slot constraints, leading to missed proposals or incorrect latency expectations."
    },
    {
      id: 18,
      term: 'Block Timestamp',
      definition: "The block timestamp records the time at which a block is created, usually expressed in milliseconds. It provides a temporal reference for when the block entered the chain.",
      whyCare: "Timestamps enable: Time-based smart contract logic, Ordering guarantees, Auditing and analytics. They are essential for contracts that rely on delays, expirations, or temporal conditions.",
      whatWrong: "Mixing timestamps (milliseconds) with seconds-based assumptions a key Supernova migration warning can cause severe logic errors. Contracts may trigger too early, too late, or not at all, leading to broken flows or exploitable conditions."
    },
    {
      id: 19,
      term: 'Blockchain Trilemma',
      definition: "The blockchain trilemma describes the tension between decentralization, security, and scalability the idea that improving two often weakens the third.",
      whyCare: "It frames the core challenge of blockchain design. MultiversX explicitly tackles the trilemma using Adaptive State Sharding, Secure PoS, and parallel execution aiming to scale without sacrificing decentralization or security.",
      whatWrong: "Treating the trilemma as a law rather than a challenge can lead to shallow analysis. Developers may assume trade-offs are unavoidable and fail to understand how MultiversX's architecture intentionally bends not ignores the trilemma through design choices."
    },
    {
      id: 20,
      term: 'Breadcrumbs',
      definition: "Breadcrumbs are small pieces of temporary information linked to an account while its transactions are still pending. They help the network remember what an account is currently doing before everything is fully confirmed on-chain. Think of them as \"notes in the margin\" the system uses while work is still in progress.",
      whyCare: "With Supernova pushing faster blocks and more asynchronous execution, transactions don't always move from \"sent\" to \"finalized\" instantly. Breadcrumbs exist so the network can track ongoing activity, dependencies, and execution flow without locking in state too early. They help keep things organized while the system is still deciding.",
      whatWrong: "If builders treat breadcrumbs like finalized data, they can show users incorrect balances, statuses, or execution outcomes. Since breadcrumbs live in the mempool, they can disappear, change, or never make it on-chain at all. In short: breadcrumbs explain what's happening now, not what's guaranteed."
    },
    {
      id: 21,
      term: 'Byzantine Assumptions',
      definition: "Byzantine assumptions are the idea that not everyone in the network will behave honestly. Some participants may fail, lie, go offline, or actively try to break things and the system is designed with that reality in mind. In other words: the network doesn't just trust vaguely.",
      whyCare: "Blockchains are open systems. Anyone can run a node or validator, so the protocol must assume that a portion of them could act maliciously. MultiversX's security model starts from this assumption and builds safeguards so the chain stays correct even when some actors misbehave.",
      whatWrong: "If builders assume \"everyone plays fair,\" they may rely on fragile logic for example, trusting early signals, provisional data, or a single validator's view. That kind of thinking breaks quickly in adversarial environments and can lead to incorrect confirmations or exploitable designs."
    },
    {
      id: 22,
      term: 'Byzantine Fault Tolerance (BFT)',
      definition: "Byzantine Fault Tolerance is the network's ability to keep working correctly even when some validators act maliciously or unpredictably as long as the number of bad actors stays below a defined threshold.",
      whyCare: "Since Byzantine behavior is expected, the system must survive it. MultiversX uses BFT principles within Secure Proof of Stake so blocks can still be produced, validated, and finalized even if some validators are offline, slow, or dishonest.",
      whatWrong: "Overestimating BFT guarantees can be dangerous. BFT doesn't mean \"nothing can go wrong ever\" it means the system tolerates some faults. Assuming unlimited tolerance can cause poor risk handling, especially in high-value or time-sensitive applications."
    }
  ],
  'C': [
    {
      id: 23,
      term: 'Consensus',
      definition: "Consensus is the process by which validators agree on the next valid block and the correct state of the blockchain. It's how the network decides \"this is the truth\" without a central authority.",
      whyCare: "Without consensus, every node could see a different version of history. Consensus ensures all honest participants converge on the same outcome even in a distributed, adversarial environment.",
      whatWrong: "If developers think consensus is instantaneous or automatic, they may act on data too early. Under Supernova, execution, notarization, and finalization are more clearly separated misunderstanding this can cause premature confirmations or incorrect assumptions about state certainty."
    },
    {
      id: 24,
      term: 'Computational',
      definition: "Computational refers to work performed by computers, calculations, logic execution, data processing. In blockchain, computational resources (CPU cycles, memory access) are limited and valuable, so they're measured and paid for through gas fees.",
      whyCare: "Every smart contract call consumes computational resources like running loops, reading storage, performing math. Gas prices these resources in a standard way, ensuring users pay for what they consume and preventing abuse (infinite loops that would crash validators). Understanding computational cost helps you write contracts that don't bankrupt users with fees.",
      whatWrong: "Ignoring computational efficiency leads to expensive, slow smart contracts. Unnecessary storage reads, inefficient algorithms, or redundant calculations that burns gas users didn't need to spend. On the flip side, trying to pack too much computational work into one transaction hits gas limits and fails. Always profile your contracts, identify computational hotspots, and optimize before deploying to mainnet."
    },
    {
      id: 25,
      term: 'Consensus Group',
      definition: "A consensus group is the subset of validators selected to participate in consensus for a given round. Not every validator votes on every block groups are dynamically formed to keep the process fast and scalable.",
      whyCare: "Limiting consensus to a smaller, randomly selected group reduces communication overhead and improves performance while still preserving security through randomness and rotation.",
      whatWrong: "Assuming the same validators always participate can lead to flawed mental models. Consensus groups change constantly, so relying on specific validators or expecting consistent participants undermines decentralization assumptions and can skew analysis or tooling."
    },
    {
      id: 26,
      term: 'Consensus Path',
      definition: "The consensus path is the sequence of steps a block goes through to be agreed upon from proposal, through validation and voting, to notarization and finalization.",
      whyCare: "Breaking consensus into clear stages makes the system easier to reason about, optimize, and secure. Supernova refines this path to reduce latency and improve throughput while keeping safety guarantees intact.",
      whatWrong: "If builders collapse the consensus path into a single mental step (\"block created > block final\"), they risk misinterpreting block status. This leads to incorrect UX decisions, premature confirmations, or faulty assumptions about irreversibility."
    },
    {
      id: 27,
      term: 'Consensus Proof',
      definition: "A consensus proof is the cryptographic evidence that validators have agreed on a block. It shows that the required number of validators signed off on a decision, making it verifiable by anyone else in the network.",
      whyCare: "In a decentralized system, agreement must be provable, not assumed. Consensus proofs let nodes, light clients, and external tools independently verify that a block wasn't produced by a single actor or forged outside the rules.",
      whatWrong: "If builders assume consensus without checking proofs, they may trust blocks that are still provisional or invalid. This can lead to acting on unfinalized data bad for financial apps, bridges, or anything handling value."
    },
    {
      id: 28,
      term: 'Confirmation Block',
      definition: "A confirmation block was an extra block used in earlier MultiversX designs to reinforce finality essentially a \"block that confirms the previous block.\"",
      whyCare: "Before Andromeda, confirmation blocks added an extra safety layer to ensure blocks were truly irreversible before applications relied on them.",
      whatWrong: "The key thing here: confirmation blocks no longer exist. They were removed in the Andromeda upgrade. Assuming they still exist leads to outdated logic, incorrect finality expectations, and broken tooling that waits for something the network no longer produces."
    },
    {
      id: 29,
      term: 'Cross-shard Execution',
      definition: "Cross-shard execution is the process by which smart contract logic runs across multiple shards, instead of being confined to just one.",
      whyCare: "Sharding improves scalability, but real applications don't live in isolation. Cross-shard execution allows contracts and users on different shards to interact making the network feel like one chain, not many disconnected ones.",
      whatWrong: "If builders assume cross-shard execution is instant or synchronous, they can introduce race conditions or broken flows. Results may arrive later or in stages, especially under Supernova's execution model."
    },
    {
      id: 30,
      term: 'Cross-shard Transaction',
      definition: "A cross-shard transaction is a transaction that starts in one shard but affects state in another for example, sending tokens or calling a contract on a different shard.",
      whyCare: "Without cross-shard transactions, users and contracts would be trapped inside shard boundaries. This mechanism enables full network interoperability while still benefiting from parallelism and scalability.",
      whatWrong: "Treating cross-shard transactions like single-shard ones can cause incorrect assumptions about timing and finality. Developers may expect immediate effects, when in reality the transaction completes in phases across shards."
    },
    {
      id: 31,
      term: 'Cryptographic',
      definition: "Cryptographic refers to techniques using mathematical algorithms to secure information, encryption (hiding data), hashing (fingerprinting data), signatures (proving authenticity). In blockchain, cryptographic methods ensure data can't be forged, tampered with, or read by unauthorized parties.",
      whyCare: "Cryptography is the security backbone of blockchain. Cryptographic hashes (like Root Hash, Receipts Hash) make tampering detectable. Cryptographic signatures prove validators approved blocks and users authorized transactions. Without these tools, blockchains would be insecure databases anyone could manipulate.",
      whatWrong: "Using weak or broken cryptographic primitives invites disaster. Outdated hash functions (MD5, SHA-1) have known vulnerabilities; attackers can forge collisions. Poor key management (storing private keys unencrypted, reusing keys across services) exposes accounts to theft. Not verifying cryptographic proofs (signatures, Merkle roots) means accepting potentially fraudulent data. Always use modern, audited crypto libraries and validate everything."
    }
  ],
    'D': [
    {
      id: 32,
      term: 'Decoupling',
      definition: "Decoupling refers to separating execution from consensus meaning transactions can be executed without waiting for full consensus finality first.",
      whyCare: "Tightly coupling execution and consensus limits speed. Supernova decouples them so execution can happen earlier, while consensus focuses on ordering and finality. This is a major reason Supernova achieves lesser delays and higher throughput.",
      whatWrong: "If builders assume execution equals finality, they may act on results that aren't yet irreversible. This misunderstanding is one of the biggest migration risks highlighted in Supernova and can cause premature confirmations or faulty logic."
    },
    {
      id: 33,
      term: 'Delegator',
      definition: "A delegator is a user who stakes tokens through a validator instead of running a validator node themselves. They essentially \"lend\" their stake to help secure the network.",
      whyCare: "Not everyone can run a validator node, but almost anyone can participate in network security. Delegators get to earn rewards proportional to their stake while contributing to consensus and security.",
      whatWrong: "If delegators misunderstand their role, they may expect full control over validator actions. Their rewards depend on validator performance; choosing a poor-performing or malicious validator can reduce or nullify earnings."
    },
    {
      id: 34,
      term: 'Deterministically',
      definition: "Deterministically means \"given the same inputs, you always get the same output, every time, no exceptions.\" It's the opposite of random or variable. In context, if validators process the same transactions in the same order with the same starting state, they must arrive at identical results deterministically no room for differences.",
      whyCare: "Determinism is what makes decentralized consensus possible. If execution weren't deterministic then running the same smart contract twice could produce different outcomes validators would never agree on state. Everyone independently processes transactions and must reach identical conclusions, or the network fractures into conflicting realities. Deterministic execution keeps everyone on the same page.",
      whatWrong: "Writing non-deterministic smart contracts breaks consensus. Using system clock timestamps (which vary per validator), random number generators with local seeds, or any logic that depends on validator-specific environment details creates divergence. Validators execute the \"same\" contract but get different results, leading to state mismatches and potential chain splits. Always ensure contract logic produces identical outputs given identical inputs."
    },
    {
      id: 35,
      term: 'Developer Fees',
      definition: "Developer fees are charges paid to smart contract developers whenever their contracts are executed. They compensate developers for building and maintaining contract logic on-chain.",
      whyCare: "Incentivizing developers ensures that high-quality, useful smart contracts continue to appear on the network. It aligns developer interests with network usage and adoption.",
      whatWrong: "Ignoring or miscalculating developer fees can cause underpayment, overcharging users, or misconfigured contracts. This may lead to bad UX, disputes, or unexpected contract behavior."
    },
    {
      id: 36,
      term: 'Devnet',
      definition: "Devnet (development network) is a testing blockchain where developers experiment without risking real funds or affecting mainnet. Breaking things is encouraged becsuse it exists mainly for safe trial-and-error before mainnet deployment.",
      whyCare: "Devnet is your sandbox. Test smart contracts, try risky experiments, deploy buggy code, learn the platform all without financial consequences. It mirrors mainnet's structure (same sharding, same APIs) but resets frequently and has relaxed rules. Skipping devnet testing and deploying straight to mainnet is like gambling with real money; devnet lets you make mistakes safely.",
      whatWrong: "Treating devnet performance or behavior as identical to mainnet misleads you. Devnet has lower congestion, different validator counts, sometimes experimental features not on mainnet yet. Code that works on devnet might behave differently on mainnet under real load."
    },
    {
      id: 37,
      term: 'DoS (Denial of Service)',
      definition: "A DoS attack is an attempt to disrupt the network or a service, making it slow, unresponsive, or unusable. Supernova includes design improvements to mitigate such attacks.",
      whyCare: "Networks must handle adversarial traffic safely. By designing for DoS mitigation, Supernova protects validators, nodes, and users from spamming, overloading, or intentional disruption.",
      whatWrong: "Assuming the network is immune can lead developers to expose endpoints or contracts that are easily exploited, creating downtime or financial risk."
    },
    {
      id: 38,
      term: 'Duration',
      definition: "Duration is simply a measurement of time, used in contexts like staking periods, transaction expiry, and block timing.",
      whyCare: "Time is fundamental for contracts, consensus, and rewards. Duration lets the network and developers reason about periods, delays, and temporal conditions.",
      whatWrong: "Mixing units (milliseconds vs seconds) or ignoring duration constraints can break contracts or create logic errors. This is one of the key migration issues highlighted in Supernova."
    },
    {
      id: 39,
      term: 'DurationMillis',
      definition: "DurationMillis is how you measure time in milliseconds. It's like the blockchain's stopwatch set to a high accuracy. Instead of counting \"1 second, 2 seconds,\" it's \"600 milliseconds, 1200 milliseconds.\" With Supernova running 600ms blocks, you need this level of detail to track what's happening when.",
      whyCare: "Supernova's speed relies on millisecond accuracy. If you're coding time-based logic (cooldowns, deadlines, duration checks), using milliseconds keeps you synced with how the network actually operates. Seconds are too blunt an instrument when blocks fly by every 0.6 seconds you'd lose track of what happened in which block.",
      whatWrong: "Mixing milliseconds with second-based math is where things go offhand. Imagine your contract calculates `now + 3600` thinking \"add an hour,\" but `now` is in milliseconds. Congrats, you just set a deadline 3.6 seconds away instead of an hour. The migration docs stresses about this for a reason, always know which unit you're working with and convert specifically at boundaries."
    },
    {
      id: 40,
      term: 'DurationSeconds',
      definition: "DurationSeconds measures time in whole seconds the traditional way before Supernova demanded millisecond accuracy. It's simpler, easier for humans to read, and totally fine when you don't need sub-second accuracy.",
      whyCare: "Not everything needs millisecond precision. User-facing timers, epoch durations, and staking lockups work great in seconds because nobody cares about the exact millisecond a 30-day period ends. Using DurationSeconds keeps your brain sane when millisecond math isn't necessary.",
      whatWrong: "The danger is forgetting to convert when crossing boundaries. If your frontend displays \"time remaining: X seconds\" but your backend calculates in milliseconds. Skip that conversion and your UI shows wildly wrong numbers."
    }
  ],
  'E': [
    {
      id: 41,
      term: 'EGLD',
      definition: "EGLD is the native token of MultiversX, used for paying transaction fees, staking, governance, and interacting with smart contracts.",
      whyCare: "Every blockchain needs a unit of value to reward validators, fund operations, and secure the network. EGLD serves as that unit for MultiversX, enabling economic activity and security through staking.",
      whatWrong: "Confusing EGLD with other tokens can break contract economics, reward calculations, or payment flows. Miscalculating fees in EGLD leads to failed transactions or poor user experience."
    },
    {
      id: 42,
      term: 'EIE (Execution-Result Inclusion Estimator)',
      definition: "The EIE is the algorithm that figures out how many execution results can safely fit in the next block's header. It's basically the network's traffic controller, calculating \"if validators finish executing block N by time X, we can notarize it in block N+1 without causing delays.\"",
      whyCare: "Supernova split execution from consensus blocks get finalized before execution finishes. That's genius for speed but creates a problem like when do you notarize results? Too early and slow validators can't keep up; too late and you waste throughput. EIE solves this by doing the math, ensuring even minimum-spec hardware has enough time to execute before results must be notarized.",
      whatWrong: "If you build tools assuming execution results appear instantly in the same block, you're ignoring EIE's existence. Results get notarized in the next block (or later if validators are catching up), not immediately."
    },
    {
      id: 43,
      term: 'Eligible Validator',
      definition: "An eligible validator is a node that meets the criteria to participate in consensus for a given round or epoch.",
      whyCare: "Not all nodes can vote or propose blocks. Eligibility makes sure only nodes with proper stake, uptime, and performance participate, maintaining high security and work time.",
      whatWrong: "Assuming any node can propose or validate blocks without checking eligibility, it can lead to a break in consensus logic, mislead monitoring tools, or cause miscounted rewards."
    },
    {
      id: 44,
      term: 'Emission Schedule',
      definition: "The emission schedule defines how new EGLD tokens are created over time. Imagine it as the \"planned printing\" of the network's money supply.",
      whyCare: "It controls inflation and rewards for validators and delegators. Predictable emission ensures network economics remain balanced, incentivizing participation while avoiding sudden oversupply.",
      whatWrong: "Ignoring the emission schedule can lead to wrong assumptions about staking rewards, validator incentives, or token supply. For apps, it may affect financial projections or contract logic that depends on token issuance."
    },
    {
      id: 45,
      term: 'End-of-Epoch',
      definition: "End-of-epoch marks the conclusion of a blockchain epoch, a fixed period after which validator rotations, rewards, and checkpoints occur.",
      whyCare: "It provides a natural reset for validator groups, reward distribution, and state finality checks. Supernova uses end-of-epoch transitions to maintain security, fairness, and orderly progression.",
      whatWrong: "Assuming all updates happen immediately or ignoring epoch boundaries can lead to confusion about rewards, validator status, or contract scheduling."
    },
    {
      id: 46,
      term: 'Epoch',
      definition: "An epoch is a fixed-length time period in the blockchain, used to structure validator rotations, consensus rounds, and reward calculations.",
      whyCare: "It provides predictable intervals for system-wide updates and coordination. Without epochs, validator selection and reward schedules would be a mess.",
      whatWrong: "Treating epoch boundaries as arbitrary or acting too early/late can cause misaligned rewards or misinterpreted validator assignments."
    },
    {
      id: 47,
      term: 'Equivocation',
      definition: "Equivocation happens when a validator produces conflicting blocks for the same position in the chain, essentially \"double-signing\" or misbehaving.",
      whyCare: "The network tracks and penalizes equivocation to protect security. It's a way to detect malicious behavior and maintain trustworthiness of validators.",
      whatWrong: "Ignoring equivocation rules can result in trusting dishonest validators, miscounting votes, or failing to slash misbehaving nodes which weakens security guarantees."
    },
    {
      id: 48,
      term: 'ESDT (eStandard Digital Token)',
      definition: "ESDT is MultiversX's standard for creating tokens, similar to ERC-20 on Ethereum. It defines rules for transfers, balances, and smart contract interaction.",
      whyCare: "It allows developers to issue, manage, and interact with tokens consistently across the network. Standardization ensures tools, wallets, and contracts can all work together seamlessly.",
      whatWrong: "Incorrectly implementing or interacting with ESDTs can break token transfers, fail to track balances correctly, or cause incompatibility with wallets and other contracts."
    },
    {
      id: 49,
      term: 'Estimated Gas',
      definition: "Estimated Gas is your best guess at how much computational work a transaction will need before you actually run it. Like estimating how much gas you need for a road trip you calculate based on distance and your car's strength, but you won't know the exact amount until you've driven.",
      whyCare: "You can't just send a transaction and hope for the best. Set your gas limit too low and execution fails mid-transaction (you still pay for what got consumed). Estimated Gas helps you set realistic limits, avoid failures, and budget fees. Post-Supernova, blocks fill based on estimates, so accurate estimation keeps the network efficient.",
      whatWrong: "Treating estimates as an ultimate feature guarantees disappointment. Actual execution might consume less gas (you overpaid) or more gas (transaction fails). Network conditions, contract state changes, and cross-shard calls all affect real consumption. Always add a buffer (10-20%) above your estimate, but stay under 2× to avoid the over-estimation penalty."
    },
    {
      id: 50,
      term: 'Execution',
      definition: "Execution is the act of running a transaction or smart contract code on the blockchain.",
      whyCare: "It transforms instructions into real changes on-chain transferring tokens, updating contracts, or triggering logic. Execution is the \"result visible\" part of blockchain operations.",
      whatWrong: "Confusing execution with finality can lead developers to assume changes are permanent before consensus confirms them a common pitfall addressed in Supernova."
    },
    {
      id: 51,
      term: 'Execution Backlog',
      definition: "The execution backlog is a list of transactions waiting to be executed or finalized.",
      whyCare: "Supernova decouples execution from consensus. Not all transactions can be executed instantly, so the backlog organizes what's pending, helping nodes process them with accuracy.",
      whatWrong: "Treating the backlog as final state can cause incorrect assumptions about balances or contract outcomes pending items might still fail or be reordered."
    },
    {
      id: 52,
      term: 'Execution Flow',
      definition: "Execution flow describes the path a transaction or contract takes during execution, from start to finish.",
      whyCare: "Understanding execution flow helps developers debug contracts, predict outcomes, and optimize performance. It clarifies how transactions interact with state, events, and results.",
      whatWrong: "Ignoring execution flow can lead to misinterpreted results, failed transactions, or inefficient contract design."
    },
    {
      id: 53,
      term: 'Execution Result',
      definition: "The execution result is the outcome of a transaction or smart contract execution success, failure, state changes, and emitted events.",
      whyCare: "It communicates what happened on-chain, enabling wallets, explorers, and apps to display accurate information and take the next steps in workflows.",
      whatWrong: "Assuming results are final before inclusion in a block (via EIE) can lead to acting on incomplete data, showing incorrect balances, or triggering dependent contracts too early."
    },
    {
      id: 54,
      term: 'ExecutionResult (struct)',
      definition: "ExecutionResult is the data structure that stores an execution result, including state changes, status, logs, and events.",
      whyCare: "It standardizes how execution outcomes are communicated across nodes, APIs, and tooling. Think of it as the \"envelope\" carrying all execution details.",
      whatWrong: "Misreading fields or assuming they're final before notarization can lead to UI errors, incorrect calculations, or misinformed automation."
    },
    {
      id: 55,
      term: 'Execute-and-Propose',
      definition: "Execute-and-Propose was an old-school consensus approach where the Leader executed transactions and proposed the block in one combined action. Via execute, bundle results, send for voting, done.",
      whyCare: "It's ancient history now, but understanding it helps you appreciate why Supernova's design is so much faster. Combining execution and proposal was simple but slow if execution took 5 seconds, consensus waited 5 seconds. Modern designs split these steps to unlock speed.",
      whatWrong: "Confusing Execute-and-Propose with current models (Execute-then-Propose or Propose-then-Execute) will mess up your mental model of how consensus works. If you're studying old docs or legacy code, know that this combined approach is dead Supernova doesn't work this way."
    },
    {
      id: 56,
      term: 'Execute Proposal',
      definition: "Execute Proposal is the step where validators actually run the transactions inside a proposed block. The Leader already sent the proposal, validators voted, consensus happened now they're processing what's inside to figure out the outcomes (state changes, gas used, receipts).",
      whyCare: "Voting confirms structure (\"this block is valid\"), but executing confirms outcomes (\"these transactions succeeded/failed, here's the new state\"). In Supernova's model, Execute Proposal happens after consensus instead of before, which is why blocks finalize fast but results appear one block later.",
      whatWrong: "Treating execution as the moment of finality misses the bigger picture. Yes, validators executed the block, but until results are notarized (embedded in a subsequent header with >2/3 signatures), they're provisional."
    },
    {
      id: 57,
      term: 'Execute-then-Propose',
      definition: "Execute-then-Propose is the pre-Supernova consensus flow where Leaders executed transactions first, bundled the results, then proposed the block for voting. Execution blocked proposals if it took 3 seconds to execute, proposals waited 3 seconds.",
      whyCare: "This was how things worked before Supernova changed the tide. Knowing Execute-then-Propose helps you understand migration docs that reference \"the old way.\" It was commendable but slow, execution time directly added to consensus latency. Supernova's Propose-then-Execute eliminates this bottleneck by decoupling the steps.",
      whatWrong: "Assuming Execute-then-Propose still applies post-Supernova breaks mental models. If your tooling expects execution results in the same block as proposals (because that's how Execute-then-Propose worked), Supernova will confuse you because results now appear in the next block."
    },
    {
      id: 58,
      term: 'Executor',
      definition: "The Executor is the component inside a validator node that physically runs the transactions once they've been proposed and voted on. It takes a block full of pending transactions, processes each one in sequence (or in parallel where possible), updates account balances, executes smart contract logic, and produces the final state changes.",
      whyCare: "With Supernova's switch to \"Propose/Vote-then-Execute,\" the Executor no longer blocks consensus. Validators vote on a block before execution happens, then the Executor runs those transactions in the background and notarizes the results in the next block. This decoupling is what enables sub-second finality consensus doesn't wait on computation anymore. The Executor ensures every validator independently arrives at the same state, which keeps the network trustless and verifiable.",
      whatWrong: "If your node's Executor can't keep up with incoming blocks (slow CPU, bad config, resource starvation), you'll fall behind. Blocks pile up, execution results get delayed, and your node starts missing the window to notarize results in subsequent headers. The network has an Execution-Result Inclusion Estimator (EIE) that assumes min-spec hardware can finish execution within a certain time, if you're slower than that, your validator becomes a delay. You won't get slashed immediately, but you'll lag, lose sync, and possibly miss rewards."
    }
  ],
  'F': [
    {
      id: 59,
      term: 'Fee Burn',
      definition: "Fee Burn is the permanent destruction of a portion of transaction fees to remove EGLD from circulation. When users pay gas fees, a percentage of those fees (adaptive between 10-50% depending on network growth) is sent to a burn address and taken out of the supply forever. It's the blockchain equivalent of shredding money except it makes the remaining money more scarce.",
      whyCare: "Fee burn directly counters inflation. MultiversX uses tail inflation to reward validators, but high network activity means more fees burned, which offsets new token issuance. If usage is high enough, the burn rate can exceed inflation, and this creates a feedback loop: more adoption > more transactions > more burn > tighter supply > potential value appreciation. The burn mechanism ties the token's scarcity directly to real network usage.",
      whatWrong: "If the burn rate is set too low during low-growth periods, inflation outpaces burns and supply builds up faster than the network can justify. If it's too high during growth phases, validators might not earn enough to secure the network properly. MultiversX's adaptive burn model (10-50% based on KPIs like staking ratio, DeFi activity, and protocol revenue) tries to balance this dynamically, but misconfigurations or poor parameter choices could destabilize the economics. Builders don't directly control burn rates, but understanding them helps you model long-term token dynamics."
    },
    {
      id: 60,
      term: 'Finality',
      definition: "Finality is the point at which a transaction becomes irreversible on-chain, confirmed, and cannot be undone by any future reorganization or consensus shift. Once a block reaches finality, all transactions inside it are permanent. No validator coalition, no chain fork, no network disruption can roll them back. It's the blockchain's version of \"done deal.\"",
      whyCare: "Finality determines how long you have to wait before trusting a transaction. Fast finality means exchanges can credit deposits faster, dApps can confirm actions instantly, and users don't sit around wondering if their payment actually went through. Pre-Andromeda, MultiversX had 12-second finality due to confirmation blocks. Andromeda cut that to 6 seconds by removing those extra confirmation steps. Supernova targets sub-second finality (100-250ms) by decoupling execution from consensus and cutting block times to 600ms. That's faster than most credit card authorizations.",
      whatWrong: "If you assume finality before it's actually achieved, you expose yourself to double-spend risks, chain reorgs, or invalid state assumptions. On MultiversX post-Andromeda, finality happens as soon as a block gets >2/3 validator votes no need to wait for a second confirmation block anymore. But if you're porting code from other chains with different finality rules, you need to adjust your logic accordingly."
    },
    {
      id: 61,
      term: 'Finality Estimation',
      definition: "Finality Estimation is the predicted or measured time it takes for a transaction to reach finality after being broadcast. It's not a protocol parameter you set, it's an observed metric based on how fast blocks are proposed, voted on, and confirmed as irreversible. Post-Supernova, the target finality estimation is 100-250ms under normal conditions.",
      whyCare: "Knowing finality estimation helps you set realistic user expectations. If your dApp displays \"Transaction confirmed\" the moment a tx lands in a block, but finality actually takes 6 seconds, users might see inconsistent state if they refresh too quickly. With Supernova's sub-second finality, this gap shrinks drastically and transactions feel instant because they are instant. For high-frequency use cases (gaming, payments, DEX trades), finality estimation directly impacts UX. Faster estimation means smoother interactions.",
      whatWrong: "If you hard-code finality assumptions based on old network behavior (pre-Andromeda's 12s), your app will be overly conservative and slow. If you assume finality is instant when it's not, you risk showing users false confirmations. The correct approach: query the network for block finality status (via APIs or SDKs) rather than guessing based on elapsed time. Supernova's 100-250ms target is measured from proposal dissemination to irreversibility, aligning with how other L1s (like Solana) measure finality, so cross-chain comparisons finally use the same baseline."
    },
    {
      id: 62,
      term: 'Finality Measurement',
      definition: "Finality Measurement is the method used to calculate how finality time is tracked and reported. It defines the start and end points of the measurement window. On MultiversX, finality measurement starts when a block is proposed (disseminated to validators) and ends when that block becomes irreversible (>2/3 validator votes exist, meaning no future fork can undo it).",
      whyCare: "Without a consistent finality measurement standard, \"fast finality\" claims are meaningless. If one chain measures from \"transaction broadcast\" and another from \"block proposal,\" you're comparing apples to oranges. MultiversX's finality measurement uses \"proposal > irreversible\" as the metric, which means the reported sub-second finality in Supernova is directly comparable to how Solana measures its ~400ms finality. This transparency lets developers, researchers, and users evaluate performance honestly.",
      whatWrong: "If you interpret finality measurements from different chains without understanding their methodology, you'll make bad architectural decisions. For example, if you think another chain has \"1-second finality\" but they're actually measuring from block creation (not broadcast), you might overestimate their speed. On MultiversX, finality measurement is standardized post-Supernova: 100-250ms from proposal to irreversibility under normal load. If you're designing cross-chain apps or evaluating networks, always check how finality is measured, not just the number."
    },
    {
      id: 63,
      term: 'Finality Rule',
      definition: "The Finality Rule is the specific set of steps/rules that determines when a block becomes final. On MultiversX post-Andromeda, the finality rule is simple: a block is final once it has a consensus proof with >2/3 validator signatures. No confirmation blocks needed, no waiting for a second round if you have >2/3 votes, the block cannot be reversed under Byzantine Fault Tolerance (BFT) assumptions. This rule is fed into the consensus protocol and enforced by all nodes.",
      whyCare: "The finality rule defines the security guarantees of the network. Pre-Andromeda, the finality rule required two consecutive blocks (proposal + confirmation) to protect against equivocation (malicious leaders producing conflicting blocks). Andromeda eliminated equivocation risk by decentralizing finalization, so the finality rule could be simplified to \"one block, one vote, done.\" This change cut finality time in half and paved the way for Supernova's sub-second speeds.",
      whatWrong: "If you build infrastructure (bridges, oracles, exchanges) that assumes older finality rules (waiting for confirmation blocks), you'll introduce unnecessary delays. Worse, if you don't wait for finality at all and accept transactions the moment they hit the mempool, you're vulnerable to reorgs and invalid state. The correct approach: query whether a block has a valid consensus proof (>2/3 sigs). If yes, it's final. If no, wait."
    }
  ],
  'G': [
    {
      id: 64,
      term: 'Gas',
      definition: "Gas is the unit that measures how much computing work a transaction requires on the MultiversX network. Every operation, sending EGLD, calling a smart contract function, reading storage, writing data costs a certain amount of gas. Complex operations consume more gas, simple transfers consume less. Users pay for gas with EGLD, and validators get compensated for processing that work.",
      whyCare: "Gas determines transaction costs and prevents spam. Without gas, someone could flood the network with infinite loops or bloated transactions and crash validators. By charging for computation, MultiversX ensures resource allocation is fair: heavy users pay more, light users pay less. For developers, understanding gas costs is important as inefficient smart contracts burn more gas per call, making your dApp expensive to use. MultiversX's gas model is also faster than most chains because contract execution gas is priced lower than data-handling gas (via the `erd_gas_price_modifier`), rewarding people for doing work on the blockchain.",
      whatWrong: "If you underestimate gas limits, your transactions fail mid-execution and you still pay for the gas consumed up to the failure point. If you overestimate wildly (setting a massive gas limit \"just to be safe\"), you'll lock up more EGLD than necessary as collateral, and post-Barnard, gross overestimation (>2× the actual cost) triggers a penalty that charges you extra. The correct approach: simulate transactions with `mxpy` or SDK calls to get accurate gas estimates, then add a small buffer (10-20%) for safety. Gas costs also vary by network congestion, so peak times can spike fees."
    },
    {
      id: 65,
      term: 'Gas Capacity',
      definition: "Gas Capacity is the maximum total amount of gas that can be consumed by all transactions in a single block. It acts as a throughput limiter: once a block hits its gas capacity, no more transactions can fit until the next block. On MultiversX, gas capacity is now measured in estimated gas (as of Supernova), meaning the network pre-calculates how much work a block can handle based on hardware constraints, then fills it accordingly. The initial Supernova target is 1.2 billion estimated gas per 600ms block.",
      whyCare: "Gas capacity determines how many transactions the network can process per second. Higher gas capacity means higher throughput, but only if validators can actually execute that much work in the time available. Supernova sets gas capacity based on min-spec validator hardware, the goal is to ensure even the slowest compliant validator can finish execution before the next block arrives. If gas capacity is too high, slow validators lag behind; if it's too low, the network underutilizes its resources and transactions queue up unnecessarily.",
      whatWrong: "If the network sets gas capacity assuming things are correct unless proven otherwise, validators can't keep up with execution, and blocks start piling up unprocessed. This is where Supernova's Execution-Result Inclusion Estimator (EIE) comes in it adjusts how many results can be notarized per block to prevent overload. For developers, gas capacity matters when planning high-traffic dApps: if your app generates more gas demand than the network's per-block capacity, transactions will queue and users will see delays. Monitoring gas capacity utilization (via explorers or APIs) helps you understand if the network is under stress."
    },
    {
      id: 66,
      term: 'Gas Limit',
      definition: "Gas Limit is the maximum amount of gas a single transaction is allowed to consume. You set this value when you create a transaction, and it acts as a safety cap: if execution hits the gas limit before finishing, the transaction fails, but you still pay for the gas consumed up to that point. It's different from Gas Capacity (which limits a whole block) Gas Limit is per-transaction. The network enforces boundaries: your gas limit must be ≥ `erd_min_gas_limit` and ≤ `erd_max_gas_per_transaction`.",
      whyCare: "Gas Limit protects you from runaway execution costs. Imagine calling a smart contract function that accidentally enters an infinite loop without a gas limit, it would drain your entire wallet. By capping the maximum gas upfront, you control your risk. For simple EGLD transfers, gas limit is easy to calculate (`50,000 + 1,500 * data_length`). For smart contracts, you need to simulate the call first to estimate actual usage, then set a gas limit slightly above that. Post-Barnard, the penalty for gross overestimation dropped from 10× to 2×, making it safer to add a buffer.",
      whatWrong: "If your gas limit is too low, the transaction fails mid-execution smart contract state changes get reverted, but you still lose the gas fee. If it's too high, you lock up more EGLD than necessary since (`gasLimit * gasPrice`) is deducted upfront, with unused gas refunded later. And if you overestimate by more than 2×, Barnard's penalty charges you extra for wasting validator resources. Always simulate complex transactions with `mxpy --simulate` or SDK methods to get accurate gas estimates, then add 10-20% headroom."
    },
    {
      id: 67,
      term: 'Gas Penalty',
      definition: "Gas Penalty is an extra fee charged when you grossly overestimate your transaction's gas limit. Prior to Barnard, the penalty threshold was 10× (if your gas limit was more than 10 times the actual gas used, you got penalized). Barnard lowered this to 2×, making the penalty given sooner but also fairer, overestimating by 2-3× is common for complex contracts, so the old 10× threshold was too lenient and allowed wasteful behavior. The penalty discourages lazy gas estimation and rewards developers who optimize their calls.",
      whyCare: "Gas penalties exist to prevent resource abuse. If there were no penalty, users could set absurdly high gas limits \"just in case,\" which wastes validator time and clogs up block space with inflated estimates. The 2× threshold (post-Barnard) means you need to be reasonably accurate simulating your transactions and tuning gas limits becomes mandatory, not optional. For builders, this is a forcing function for better UX: apps that auto-estimate gas precisely will be cheaper to use than competitors who slap on huge safety margins.",
      whatWrong: "If you ignore gas estimation entirely and just set a massive gas limit by default, you'll get penalized on every transaction where actual usage is low. This makes your dApp needlessly expensive and frustrates users who see inflated fees. The penalty also means you can't rely on \"set it high and forget it\" strategies anymore you need proper simulation pipelines in your app's transaction flow. On the flip side, if you cut gas limits too close to avoid penalties, you risk failed transactions. The balance: simulate, add a 10-20% buffer, and stay under 2× the actual cost."
    },
    {
      id: 68,
      term: 'Gas Used',
      definition: "Gas Used is the actual amount of gas a transaction consumed during execution. It is what your transaction really cost the network to process, not what you estimated. When you send a transaction, you set a Gas Limit (your maximum willingness to pay), but Gas Used is what the Executor reports after running your code. If your contract call only needed 80,000 gas but you set a limit of 100,000, Gas Used = 80,000. The difference gets refunded.",
      whyCare: "Gas Used is your efficiency scorecard. It tells you how well-optimized your smart contracts are and whether you're overpaying on fees. Developers should track Gas Used across different contract functions to identify bloat if a simple token transfer suddenly shows high Gas Used, something's wrong (maybe inefficient storage reads, unnecessary loops, or poor compiler optimization). For users, Gas Used determines your actual transaction cost: `Gas Used × Gas Price = Fee Paid`. Lower Gas Used = cheaper transactions.",
      whatWrong: "If you assume Gas Used will always match your simulations, you'll get surprised when network conditions or contract state changes cause spikes. Real-world execution can differ from local tests due to things like storage access patterns (cold vs warm reads cost different gas), cross-shard calls, or validator-side execution variability. Always compare Gas Used against Gas Limit post-transaction to catch anomalies. If Gas Used is consistently way lower than your Gas Limit, you're overestimating and might trigger penalties."
    },
    {
      id: 69,
      term: 'Genesis',
      definition: "Genesis is the first block ever created on a blockchain block zero, the origin point. On MultiversX, the Genesis block was minted in 2020 during mainnet launch and marks the network's bootstrapping phase. Unlike every other block, Genesis has no previous block to reference (because there isn't one). It's hardcoded into the protocol, contains the initial network parameters (epoch length, gas limits, staking rules), and sets the starting state for all accounts. Think of it as the blockchain's birth certificate.",
      whyCare: "Genesis defines the immutable foundation of the network. Everything that happens on-chain traces back to Genesis every transaction, every smart contract, every validator rotation can be verified by walking the chain back to block zero. For builders, Genesis parameters matter because they establish baseline assumptions: if you're migrating from another chain or designing cross-chain bridges, you need to know Genesis timestamps, initial token distributions, and genesis account allocations. Fun fact: MultiversX's Genesis also embedded the first validators who participated in Battle of Nodes (the original 2020 competition), making it a historical artifact.",
      whatWrong: "You can't \"misuse\" Genesis directly since it's immutable and hardcoded, but you can make bad assumptions about it. For example, if you're indexing the blockchain from scratch and skip Genesis (starting from block 1), you'll miss important initialization data like the first validator set, genesis account balances, or protocol constants. Some chains embed messages in their Genesis block (Bitcoin's famous \"Chancellor on brink of second bailout for banks\" quote), so skipping it means losing context. On MultiversX, Genesis also marks the start of the first epoch (epoch 0), so epoch-based calculations must account for it."
    },
    {
      id: 70,
      term: 'Gross Over-estimation',
      definition: "Gross Over-estimation happens when you set a Gas Limit that's wildly higher than the actual Gas Used specifically, more than 2× the real cost (post-Barnard upgrade). It's like ordering 10 pizzas for 2 people \"just to be safe\". Now, if your Gas Limit is more than double what your transaction actually consumes, you pay an extra fee as punishment for wasting validator resources.",
      whyCare: "Gross Over-estimation penalties exist to keep the network efficient. Without them, lazy developers could just put massive Gas Limits on everything by default, which clogs up blocks and prevents other transactions from fitting. For dApp builders, this means you need proper gas estimation pipelines in your frontend users won't tolerate needlessly inflated fees, and competitors who optimize will undercut you on cost.",
      whatWrong: "If you ignore simulation and just hardcode high Gas Limits across your app, every transaction where actual usage is low triggers the penalty."
    },
    {
      id: 71,
      term: 'Guild Wars',
      definition: "Guild Wars is one of the competitive tracks in MultiversX's Battle of Nodes initiative a team-based challenge where small groups (guilds of up to 5 members) coordinate to stress-test the Supernova upgrade. Unlike the Validator or Builder tracks (which focus on infrastructure or dApp deployment), Guild Wars is about generating meaningful network activity through timed events. Guilds set strategies, execute coordinated actions (transactions, contract calls, cross-shard operations), and compete for a share of the prize pool based on measurable outcomes like transaction volume, finality testing, and network load.",
      whyCare: "Guild Wars is a real stress test for Supernova's sub-second finality and 600ms block times. By having multiple teams simultaneously test the network with diverse use cases, MultiversX can identify edge cases, bottlenecks, and validator behavior under sustained load. For participants, it's a chance to earn rewards while shaping the network's readiness. For the ecosystem, Guild Wars produces data on how the network handles peak activity, which informs final tuning before mainnet rollout.",
      whatWrong: "Guild Wars is designed for meaningful activity, not spam. If a guild just floods the network with empty transactions to inflate volume metrics, they won't score well judges evaluate quality and strategic coordination. The goal is to simulate realistic dApp usage patterns (DeFi swaps, NFT mints, gaming transactions) under high concurrency. If you treat it like a bot farm competition, you miss the point and waste your shot at the prize pool. So design varied workflows that test different parts of the stack (cross-shard, smart contracts, token operations) and execute them in coordinated bursts to simulate peak user demand."
    }
  ],
  'H': [
    {
      id: 72,
      term: 'Hardware Requirements',
      definition: "Hardware Requirements are the minimum (and recommended) specs your machine needs to run a MultiversX validator node. As of the current network state, minimum requirements are: 4 dedicated CPUs (Intel/AMD with SSE4.1/SSE4.2 support), 16 GB RAM, and SSD storage (size depends on shard, but 500GB+ is safe). \"Dedicated\" means no shared cloud VPS CPUs your cores must be physically allocated, or your node will lag, lose rating, and get jailed.",
      whyCare: "Hardware Requirements define the barrier to entry for decentralization. MultiversX intentionally keeps specs low so more people can afford to validate, which distributes network security across a wider operator base. If you try to run a validator on underspecced hardware (say, 2 cores and 8GB RAM), you'll fall behind during execution, miss consensus rounds, and tank your rating score. Low rating = lower consensus selection probability = fewer rewards. And if your rating drops below 10, you get jailed (kicked out of consensus until you pay a 2.5 EGLD unjailing fee). The lesson: meet the specs or don't waste your stake.",
      whatWrong: "Common mistake: running multiple validators on a single machine without scaling hardware proportionally. If you want to run 4 nodes, you need 4× the minimum specs (16 cores, 64GB RAM, etc.) anything less means resource contention, performance degradation, and rating penalties across all your nodes."
    },
    {
      id: 73,
      term: 'Hash',
      definition: "A Hash is a fixed-size fingerprint of data, generated by running the data through a hash function (like SHA-256 or Keccak). Same input always produces the same hash; change even one bit of input and the hash changes completely. Hashes are one-way you can compute the hash from data, but can't reverse the hash back to the original data.",
      whyCare: "Hashes are blockchain's tamper-detection system. Store a hash of data on-chain, and anyone can verify the data later by re-hashing it and comparing. If hashes match,the data is authentic but if different, something changed. Hashes also enable efficient data structures (Merkle trees) where you prove a piece of data belonging to a large set without revealing the entire set.",
      whatWrong: "Treating hashes as unique identifiers without considering collision risk is naive though practically impossible with strong hash functions (SHA-256 has 2^256 possible outputs), collisions theoretically exist. Using weak hash functions (MD5, SHA-1) for security purposes is outright dangerous as attackers can forge collisions. Never try to reverse a hash to recover original data that's not how they work."
    },
    {
      id: 74,
      term: 'Header',
      definition: "The Header is the metadata section of a block it contains all the needed information about the block without including the actual transaction data. Think of it as the block's ID card, it has the block nonce (sequence number), timestamp, proposer signature, previous block hash (linking it to the chain), and post-Supernova notarized execution results from prior blocks. The Header is small (a few KB), fast to propagate, and is what validators vote on during consensus. Once >2/3 validators sign the Header, the block is final.",
      whyCare: "Headers are how consensus stays lightweight and fast. Instead of validators downloading and verifying every transaction before voting (which would be slow), they validate the Header's structural correctness and vote immediately. Execution happens afterward, and the results get notarized in the next block's Header. This decoupling (introduced in Supernova) is what enables sub-second finality validators don't wait for execution anymore. For developers, Headers matter when you're indexing the chain or building explorers/APIs: you can parse Headers quickly to track block production, finality, and validator activity without processing full block contents.",
      whatWrong: "If you assume the Header contains transaction data, you'll be confused when you try to extract tx details and find nothing. Headers only reference transactions indirectly (via Merkle roots or miniblock hashes). To get actual transaction payloads, you need to fetch the full block body. Another mistake: post-Supernova, Headers can include multiple execution results, so if you're parsing Headers and assume \"one block = one result,\" your indexer will break. Always check `LastExecutionResultInfo` to see how many results are embedded."
    },
    {
      id: 75,
      term: 'Header Hash',
      definition: "Header Hash is the unique cryptographic identifier of a block's Header. It's computed by hashing all the Header's contents (nonce, timestamp, proposer, previous block hash, execution results, etc.) through a cryptographic function (mainly SHA-256 or Keccak). The result is a fixed-length string (64 hexadecimal characters) that acts as the block's fingerprint. Change even one byte in the Header say, alter the timestamp by a millisecond and the Header Hash changes completely. This property makes blocks tamper-proof and allows validators to reference specific blocks.",
      whyCare: "Header Hash is how blocks are linked together. Each block's Header contains the Header Hash of the previous block, creating an unbreakable chain from Genesis to the present. If someone tried to alter a past block (say, to reverse a transaction), the Header Hash would change, breaking the chain and immediately alerting every validator. For developers, Header Hashes are important for APIs and explorers: you reference blocks by their hash when fetching data (`/blocks/{headerHash}`), and you verify block authenticity by recomputing the hash and comparing it to what validators signed.",
      whatWrong: "If you treat Header Hash as an arbitrary ID (like a database UUID) instead of a cryptographic commitment, you'll miss security implications. For example, if you're building a bridge or oracle and you accept \"block data\" without verifying the Header Hash matches what's on-chain, an attacker could feed you fake blocks and you'd blindly trust them. Always recompute the hash locally and compare. Another mistake: assuming Header Hashes are sequential or predictable they're not. Hash functions are designed to produce unpredictable outputs, so you can't \"guess\" the next block's hash."
    },
    {
      id: 76,
      term: 'Header Nonce',
      definition: "Header Nonce is the sequential block number embedded in the Header, it's the block's position in the chain. Block 0 is Genesis, block 1 comes next, block 2 after that, and so on. Unlike \"nonce\" in Proof-of-Work (where it's a random number miners force in to find a valid hash), MultiversX's Header Nonce is deterministic and increases by 1 for every block added to a shard. Each shard has its own independent nonce sequence, so shard 0 might be at nonce 10,000,000 while shard 1 is at 10,000,003 (they progress in parallel but not always in lockstep..1,2,3 due to varying validator speeds).",
      whyCare: "Header Nonce is how you navigate the blockchain in order. Want to know how many blocks have been produced since Genesis? Check the latest Header Nonce. Want to fetch blocks in order? Query by increasing nonce. For developers, Header Nonce is important for syncing nodes, building explorers, and tracking finality. If a block has nonce N and finality requires 1 confirmation, you know block N is final once you see block N+1. Header Nonce also helps validators detect gaps: if they receive a block with nonce 1000 but their last processed block was 998, they know they're missing block 999 and need to request it.",
      whatWrong: "If you assume Header Nonce is globally unique across all shards, you'll have collisions shard 0 block 5000 and shard 1 block 5000 are completely different blocks. Always pair Header Nonce with shard ID when referencing blocks. Don't assume blocks are always produced in perfect sequence. Sometimes a validator misses a round, so you might see nonce 100, 101, 103 (skipping 102). Your code must handle gaps well enough, don't crash if the next nonce isn't exactly +1. On MultiversX, consensus can progress even if a proposer is offline, leaving gaps in the nonce sequence."
    },
    {
      id: 77,
      term: 'Header Schema',
      definition: "Header Schema is the structured format that defines what fields a block Header contains and how they're encoded. Pre-Supernova, the schema included the basics: nonce, timestamp, proposer signature, previous block hash, and (on Andromeda) one scheduled execution result. Post-Supernova, the schema expanded significantly and headers now support multiple execution results, a compact `LastExecutionResultInfo` field, and millisecond timestamps. The schema is defined at the protocol level and enforced by all validators if a block's Header doesn't match the schema, it's rejected.",
      whyCare: "Header Schema changes are protocol upgrades. When Supernova activates, every validator must understand the new schema or they'll fail to parse incoming blocks and fall out of sync. For developers, Header Schema matters because it defines what data you can extract from APIs. Post-Supernova, `ApiBlock` exposes the new schema but maintains backward compatibility by deriving legacy fields (like `rootHash`) from `LastExecutionResult` during a transition window. If you hardcode assumptions about Header Schema in your dApp or indexer, protocol upgrades will break your code unless you adapt.",
      whatWrong: "If you build tooling that parses Headers directly (bypassing `ApiBlock`) and hardcode the old schema, Supernova breaks for you. For example your indexer expects exactly one execution result per Header, but post-Supernova, Headers can have multiple results. So your parser chokes, crashes, and stops syncing. Always use official SDKs or ApiBlock abstractions, which handle schema changes. If you must parse raw Headers, version your parser and check the protocol epoch to determine which schema to apply."
    },
    {
      id: 78,
      term: 'High Throughput',
      definition: "High Throughput is the network's ability to process a large number of transactions per second (TPS) sustainably. MultiversX achieves high throughput through sharding, each shard processes transactions in parallel, and the total network TPS is roughly shards × per-shard TPS. Pre-Supernova, MultiversX could handle ~15,000 TPS under peak load. Post-Supernova, with 600ms blocks and decoupled execution, the target throughput is way higher exact numbers depend on transaction complexity, but the network is designed to scale horizontally as more shards are added.",
      whyCare: "High Throughput determines whether the network can support mainstream adoption. If TPS is capped low, congestion happens fast, fees spike, and users leave. MultiversX's high throughput means dApps can onboard millions of users without worrying about the chain becoming a bottleneck. For builders, this is your competitive advantage: you can build applications that would be impossible on slower chains (high-frequency DeFi, on-chain gaming, real-time payments) because the network can actually handle the load.",
      whatWrong: "High Throughput doesn't mean infinite capacity. If every dApp on the network suddenly decides to spam transactions simultaneously, you'll still hit limits gas capacity per block, mempool congestion, validator execution speed. The balance: design your dApp to be transaction-efficient. Don't broadcast 10 separate transactions when you could batch them into one smart contract call. Also, high throughput assumes well-distributed load across shards; if all your transactions hit one shard (because your contract lives there), you'll bottleneck that shard while others sit idle. Use cross-shard design patterns to spread the load."
    },
    {
      id: 79,
      term: 'Immutable Miniblocks',
      definition: "Immutable Miniblocks are a future architectural upgrade where miniblocks (the atomic units of cross-shard transactions) become locked and unchangeable once proposed, before execution happens. Currently, miniblocks can have transactions removed during execution if they're invalid or unpayable, then execution filters out the broken ones. With immutable miniblocks, what the proposer puts in is what gets executed. No post-proposal filtering, no execution-time adjustments. It's a \"freeze on proposal\" approach.",
      whyCare: "Immutable Miniblocks would simplify the execution model and improve predictability for cross-shard operations. Right now, a miniblock that looks valid at proposal time might shrink during execution (invalid txs get dropped), which creates uncertainty for indexers, explorers, and users tracking cross-shard flows. If miniblocks were immutable, you'd know exactly what's being executed the moment the block is finalized, no surprises. This also opens the door for bandwidth optimizations validators wouldn't need to re-transmit execution results separately if the miniblock structure itself is guaranteed stable.",
      whatWrong: "Immutable Miniblocks introduce a trade-off: proposers must be more careful when selecting transactions. If a proposer includes an invalid tx in an immutable miniblock, the entire miniblock might fail or get rejected, wasting block space and delaying valid transactions. This puts more pressure on transaction validation before proposal, which could slow down block production if validators aren't optimized."
    },
    {
      id: 80,
      term: 'Indexer',
      definition: "An Indexer is a service that watches the blockchain, processes every block and transaction, and organizes the raw on-chain data into a searchable, queryable database. Instead of nodes just storing blocks in sequential order, the Indexer breaks everything down by account addresses, transaction types, token transfers, smart contract events, NFT metadata, anything you'd want to filter or search.",
      whyCare: "Without an Indexer, fetching historical data from a blockchain gets really slow. Want to see all transactions for a specific address? You'd have to scan every single block from Genesis forward and filter manually. With an Indexer, that query becomes instant just hit an API endpoint and get the results in milliseconds.",
      whatWrong: "If your Indexer falls behind (slow sync, insufficient resources), the data it serves becomes stale. Users see outdated balances, explorers show missing transactions, and dApps make decisions based on old state."
    },
    {
      id: 81,
      term: 'Inflation',
      definition: "Inflation is the rate at which new EGLD tokens are created and added to the total supply. On MultiversX, inflation comes from validator staking rewards, new EGLD is minted each epoch to pay validators and delegators for securing the network.",
      whyCare: "Inflation funds network security. Without it, validators would only earn transaction fees, which might not be enough to incentivize sufficient staking (especially if network activity is low). Tail inflation ensures there's always a budget for validators, even decades from now for more supply > potential dilution for holders. MultiversX's adaptive model tries to balance this by tying inflation to real growth (DeFi TVL, staking ratio, protocol revenue). If the network thrives, inflation persists but is offset by fee burns. If growth stalls, inflation reduces faster, protecting holders.",
      whatWrong: "If inflation is set too high relative to actual network usage, token holders get diluted and price suffers (more sellers than buyers). If it's too low, validators exit because rewards aren't worth the operational costs, weakening network security. MultiversX's adaptive inflation model uses rolling quarterly KPIs to avoid both extremes, but it requires trust in the governance process parameters correctly."
    },
    {
      id: 82,
      term: 'Intra-shard',
      definition: "Intra-shard refers to transactions that happen entirely within a single shard both the sender and receiver live in the same shard. These are the simplest, fastest transactions on MultiversX because they don't require coordination across shards. The shard processes the transaction locally, updates both accounts' states, and that's it. Just validate, execute and finalize.",
      whyCare: "Intra-shard transactions are MultiversX's fast path. They finalize in a single block (~600ms post-Supernova, 6 seconds pre-Supernova) and consume minimal resources because there's no cross-shard communication overhead. For builders, this means if you can design your dApp to keep related accounts in the same shard, your users get near-instant transactions.",
      whatWrong: "You can't control which shard your users' addresses live in, MultiversX's sharding is already determined based on address hash. So if you assume all your users will magically cluster in one shard for intra-shard speed, you'll be disappointed. Most onchain activities are actually cross-shard by nature."
    },
    {
      id: 83,
      term: 'Irreversible',
      definition: "Irreversible means a transaction or block has reached finality and can never be undone, reversed, or altered not by validators, not by forks, not by any future consensus change. Once something is irreversible, it's permanent blockchain history. On MultiversX, a block becomes irreversible once it has >2/3 validator signatures (consensus proof). At that point, the economic and cryptographic cost of reversing it exceeds any rational attacker's resources.",
      whyCare: "Irreversible is the gold standard for transaction confidence. It's what lets exchanges credit deposits, bridges release locked funds, and users trust that their payment actually went through.",
      whatWrong: "If you treat transactions as irreversible before they actually are, you open yourself to double-spend attacks or state inconsistencies. This is important for high-value operations: bridges, exchanges, payment processors. MultiversX's finality rule is clear 2/3 validator votes = irreversible but if you're integrating from another chain with different rules don't assume same-block finality. Always check the consensus proof exists before considering something irreversible."
    },
    {
      id: 84,
      term: 'JIT Bomb',
      definition: "A JIT Bomb is a type of attack vector targeting smart contract virtual machines that use Just-In-Time (JIT) compilation to optimize code execution. The attacker creates corrupted contract bytecode designed to exploit the JIT compiler itself either by causing it to generate unsafe native code, triggering excessive compilation overhead that stalls execution, or manipulating constant values in the bytecode so they're reinterpreted as executable instructions (a technique called \"JIT spraying\").",
      whyCare: "JIT compilation is becoming more common in blockchain VMs While JIT offers massive performance gains (up to 6.9× for compute-heavy contracts), it also introduces a new attack surface. A JIT Bomb could slow down or crash validator nodes, delay block production, or in extreme cases allow attackers to execute arbitrary code by hijacking the JIT-generated machine instructions.",
      whatWrong: "If blockchain VMs implement JIT compilation without proper sandboxing, JIT Bombs become viable. The attack works by embedding carefully chosen constant values in smart contract code values that, when JIT-compiled into native x86/ARM instructions, become malicious opcodes. By jumping into the middle of these instructions (exploiting x86's variable-length encoding), attackers can execute unintended logic. Defenses include: (1) sandboxing JIT-generated code so it can't access host memory, (2) disabling JIT for untrusted contracts, (3) randomizing JIT code layout to prevent predictable exploitation. If you're building a VM with JIT, don't ignore JIT bombs."
    }
  ],
  'L': [
    {
      id: 85,
      term: 'LastExecutionResult',
      definition: "LastExecutionResult is a new field in MultiversX's ApiBlock schema (introduced in Supernova) that holds the most recent execution outcome corresponding to a block's state. Pre-Supernova, execution results and block headers were tightly coupled each header contained its own state root. Post-Supernova, execution happens after consensus, so Headers now reference execution results rather than embedding them. LastExecutionResult bridges this gap by giving API consumers a clean way to access the finalized state (rootHash, receiptsHash, gas used, etc.) without parsing internal protocol structures.",
      whyCare: "LastExecutionResult is your single source of truth for \"what state does this block represent?\" If you're building explorers, wallets, or indexers, you'll query LastExecutionResult to get the canonical state root, transaction receipts, and execution metadata. The field also supports backward compatibility during the Supernova transition, `ApiBlock` derives legacy top-level fields (like `rootHash` and `validatorStateRootHash`) from LastExecutionResult, so old clients keep working while new ones migrate to the updated schema. This is needed for ecosystem continuity during protocol upgrades.",
      whatWrong: "If you hardcode assumptions that `rootHash` is always a top-level field in block responses, Supernova breaks you because post-upgrade, `rootHash` lives inside `LastExecutionResult`, If you're building new tooling, always read from `LastExecutionResult` directly don't rely on the legacy fields."
    },
    {
      id: 86,
      term: 'LastExecutionResultInfo',
      definition: "LastExecutionResultInfo is a compact metadata structure that tracks which execution result corresponds to the current blockchain state. It's smaller than the full LastExecutionResult just enough info to identify which result is the latest (via `NotarizedOnHeaderHash`) and link it to the underlying execution data (`ExecutionResult` reference.",
      whyCare: "With Supernova's decoupled execution model, Headers can notarize multiple execution results in one block (if validators are catching up after a lag). LastExecutionResultInfo helps you navigate this by clearly marking which result is the \"current\" one. For indexers and explorers, this is important as you don't want to accidentally display outdated state because you took the wrong execution result from a Header that references several. By checking LastExecutionResultInfo, you know exactly which result reflects the chain tip.",
      whatWrong: "If you assume Headers always notarize exactly one execution result and ignore LastExecutionResultInfo, your indexer will break when catch-up scenarios happen (validators executing multiple pending proposals in one block). You'll either parse the wrong result or crash trying to fit multiple results into a single-result data model. So always check `LastExecutionResultInfo.NotarizedOnHeaderHash` to identify which Header's execution is the canonical current state, then fetch the corresponding `ExecutionResult`."
    },
    {
      id: 87,
      term: 'Latency',
      definition: "Latency is the time delay between when an action is initiated and when it completes. In blockchain terms, it usually refers to transaction latency how long from broadcast to finalization or network latency how long messages take to arrive between validators.",
      whyCare: "Latency directly impacts UX. High latency means users wait, refresh, wonder if their transaction failed, and eventually rage-quit to a faster chain. Low latency makes dApps feel responsive DEX trades execute instantly and NFT mints confirm before you finish your coffee.",
      whatWrong: "If you optimize for ultra-low latency but sacrifice safety or decentralization, you've built a fast but fragile system. Supernova achieves low latency by decoupling execution from consensus, but validators still need time to propagate votes and reach >2/3 agreement. If network conditions degrade (high packet loss, validator outages, DDoS attacks), latency spikes. Your dApp must handle this with strategy don't assume sub-second finality is guaranteed under all conditions."
    },
    {
      id: 88,
      term: 'Leader',
      definition: "The Leader (also called the Proposer) is the validator selected to construct and broadcast the next block in a given round. In MultiversX's consensus model, leadership rotates every round, a new validator becomes Leader based on a pseudorandom selection algorithm tied to the previous block's randomness and the validator set. The Leader gathers pending transactions from the mempool, package them into a block, and send it to all other validators for voting.",
      whyCare: "If the Leader is offline, malicious, or slow, block production stalls. Pre-Andromeda, this was a bigger problem because Leaders also had to execute transactions before proposing, which added delays. Post-Supernova, Leaders propose without executing first, so even if execution is slow, consensus can still progress.",
      whatWrong: "If a Leader goes rogue, they can't break consensus (BFT ensures >2/3 validators must agree before a block is final), but they can censor transactions by refusing to include them in their proposal. This is why validator decentralization matters if a small number of validators control most Leader selections (due to high stake concentration), they can censor at will."
    },
    {
      id: 89,
      term: 'Liveness',
      definition: "Liveness is the blockchain's ability to keep making progress new blocks keep getting produced, transactions keep getting confirmed, the chain doesn't stall or get stuck indefinitely. A chain with liveness guarantees that as long as >2/3 of validators are online and honest, consensus will never deadlock.",
      whyCare: "Without liveness, the blockchain becomes a frozen ledger > useless. If validators can't agree on the next block, transactions sit in the mempool forever, users can't transact, dApps break, and trust evaporates. Liveness failures are rare on well-designed chains, but they can happen (network partitions, validator outages, bugs).",
      whatWrong: "If you over-optimize for liveness at the expense of safety, you risk consensus bugs (multiple conflicting blocks finalized at the same height). This is the classic CAP theorem dilemma: in a distributed system, you can't have perfect consistency, availability, and partition tolerance simultaneously. MultiversX prioritizes safety over liveness in edge cases. If there's ambiguity about which block is correct, validators will halt rather than risk a safety violation."
    },
      ],
      'M': [
        {
      id: 90,
      term: 'Mainnet',
      definition: "Mainnet is the live production blockchain where real transactions happen with real economic value. Mainnet is where actual EGLD changes hands, smart contracts execute with real stakes, and validators earn rewards. It's the final, publicly accessible version of the network.",
      whyCare: "Mainnet is where your dApp goes live and users interact with real money. Testing on devnet/testnet is safe but mainnet is where bugs cost real funds and hacks have real consequences.",
      whatWrong: "Deploying untested code directly to mainnet is financial suicide. If your contract has bugs, exploiters will drain it before you can patch. Always test on devnet/testnet first, audit your code, then migrate. Also, never mix network constants (chainID, API endpoints) between mainnet and testnets; transactions signed for one won't work on the other."
    },
    {
      id: 91,
      term: 'Mempool',
      definition: "The Mempool (memory pool) is where pending transactions wait before being included in a block. When you broadcast a transaction, it lands in validators' mempools, sits there until a Leader selects it for a proposal, then gets executed and removed. It's like a blockchain's waiting room transactions queue up, sorted by gas price and nonce, until a block picks them up.",
      whyCare: "Mempool dynamics determine transaction speed and cost. If the mempool is empty, your tx gets included immediately. If it's congested (lots of pending txs), you compete on gas price higher fees get priority.",
      whatWrong: "If you broadcast duplicate transactions (same nonce), only one makes it into a block; the rest fail. If your gas price is too low during congestion, your tx sits in the mempool for ages while higher-paying txs jump ahead."
    },
    {
      id: 92,
      term: 'Meta Blocks',
      definition: "Meta Blocks are the blocks produced by the metachain the special coordination shard that doesn't process user transactions. Instead, Meta Blocks notarize execution results from regular shards, finalize cross-shard miniblocks, track validator set changes, and handle epoch transitions. They're structurally different from shard blocks because they aggregate data rather than execute transactions.",
      whyCare: "Meta Blocks are the glue holding sharded execution together. Without them, shards couldn't communicate securely or finalize cross-shard transactions. The metachain acts as the source of truth for \"which shard blocks are final,\" \"which validators are active,\" and \"what state roots exist.\" For developers, Meta Blocks matter when tracking cross-shard flows your transaction might execute on shard 0, but it's not truly final until the metachain notarizes it in a Meta Block.",
      whatWrong: "If you ignore Meta Blocks and only watch shard blocks, you'll miss cross-shard finality. A transaction can appear finalized on shard 0 but still be pending metachain notarization, if you release funds based on shard-only confirmation, you risk reorgs. Always wait for metachain notarization on cross-shard ops."
    },
    {
      id: 93,
      term: 'Metachain',
      definition: "The Metachain is MultiversX's special coordination shard that doesn't process user transactions. Instead, it finalizes cross-shard operations, notarizes shard block execution results, manages validator sets, handles epoch transitions, and maintains the canonical chain state. It's the orchestration layer that keeps the 3 regular shards synchronized and secure.",
      whyCare: "The Metachain is why MultiversX's sharding works securely. Without it, shards would be isolated chains with no way to safely move assets or data between them. Cross-shard transactions flow through the metachain for notarization, your shard 0 > shard 1 transfer isn't final until the metachain confirms both sides. The metachain also enforces global protocol rules (epoch boundaries, validator rotations) that individual shards can't override.",
      whatWrong: "If you design dApps assuming instant cross-shard finality, you'll be wrong because cross-shard txs require 3 blocks (shard 0 proposes > metachain notarizes > shard 1 executes), which adds latency compared to intra-shard."
    },
    {
      id: 94,
      term: 'MetaExecutionResult',
      definition: "MetaExecutionResult is what the metachain produces after executing coordination work like notarizing shard results and tracking epoch-level stats. It includes validator performance metrics, accumulated fees for the entire epoch, developer rewards, all the chain-wide housekeeping data.",
      whyCare: "If you're building anything that needs epoch summaries staking dashboards, fee analytics, validator scorecards, MetaExecutionResult is your data source. Shards only know their local activity; the metachain gathers everything and packages it into MetaExecutionResult. It's the single source of truth for \"what happened this epoch across all shards.\"",
      whatWrong: "Parsing MetaExecutionResult with regular ExecutionResult tools crashes because the schemas differ. The metachain version has extra fields (ValidatorStatsRootHash, epoch-level fees) that shard results don't. Always check which type you're dealing with before trying to extract data, or your indexer will choke on unexpected structures."
    },
{
  id: 95,
  term: 'Migration',
  definition: "Migration is the process of upgrading your smart contracts, dApps, or infrastructure to comply with a new protocol version. When MultiversX ships major upgrades (Andromeda, Barnard, Supernova), developers often need to migrate code update gas estimates, adjust for new block times, handle millisecond timestamps, refactor assumptions about execution order, etc. It's the developer-side work required to stay compatible with protocol changes.",
  whyCare: "Ignoring migrations breaks your dApp. Supernova's shift to 600ms blocks and propose-then-execute consensus changes fundamental assumptions if your contracts hardcode 6-second block times, they'll malfunction post-upgrade. Migration checklists (like Supernova's docs list) spell out exactly what to update.",
  whatWrong: "Rushing migration without testing is disaster. If you deploy \"migrated\" code to mainnet without devnet/testnet verification, you'll discover bugs in production when real users are affected."
},
{
  id: 96,
  term: 'Millisecond Timestamps',
  definition: "Millisecond Timestamps are time values with millisecond (e.g., 1672531200000 instead of 1672531200). Pre-Supernova, MultiversX used second-level timestamps for block times and smart contract functions like `getBlockTimestamp()` Post-Supernova, everything switches to millisecond to support 600ms block times.",
  whyCare: "Millisecond Timestamps enable Supernova's speed. With 600ms blocks, second-level timestamps would lump multiple blocks into the same second, breaking ordering logic. For developers, this is a migration requirement: smart contracts using time-based logic (auctions, vesting, cooldowns) must convert from seconds to milliseconds at the activation epoch. The good news is you don't need to manually multiply/divide by 1000 everywhere MultiversX provides .to_seconds() and .to_millis() helper functions that make conversions easier and readable in your code.",
  whatWrong: "Mixing seconds and milliseconds in calculations creates dangerous bugs. Example: your contract calculates `deadline = currentTimestamp + 86400` assuming seconds (24 hours). Post-Supernova, if `currentTimestamp` is in milliseconds, you just set a deadline 86400ms (86 seconds) in the future, not 24 hours. To avoid this, migrate to TimestampSeconds/DurationSeconds for existing logic stored in seconds, then use the helper functions to convert when interfacing with the new millisecond-based system. If your contract isn't deployed yet, switch everything to milliseconds from the start.",
  credit: "Special thanks to Andrei Marinica (@andreimmarinica) for clarifying the mifration path and the helper functions that simplify timestamp handling during the Supernova transition."
},
{
  id: 97,
  term: 'Min-spec',
  definition: "Min-spec (minimum specification) is the lowest acceptable hardware configuration that can run a validator node and keep up with network demands.",
  whyCare: "Min-spec sets decentralization boundaries. If requirements are too high only rich operators can validate, concentrating power. If too low, the network can't handle load and validators lag. MultiversX targets mid-tier hardware to balance accessibility with performance.",
  whatWrong: "Running below min-spec guarantees failure. Your node lags, misses consensus rounds, tanks its rating, gets jailed. You'll burn stake on unjailing fees and miss rewards. Running multiple validators on a single min-spec machine also fails you need 4× the resources for 4 nodes."
},
{
  id: 98,
  term: 'Miniblock',
  definition: "A Miniblock is a subset of transactions within a block, typically used for cross-shard operations. Instead of blocks containing raw transaction lists, they contain miniblocks each miniblock groups related transactions (same sender shard, same receiver shard).",
  whyCare: "Miniblocks are MultiversX's atomic cross-shard unit. They enable sharded execution without sacrificing consistency. When you send EGLD from shard 0 to shard 1, the transaction goes into a cross-shard miniblock, gets validated on shard 0, notarized by metachain, then executed on shard 1. If the miniblock is valid, every transaction inside succeeds (or fails). Currently, miniblocks can shrink during execution (invalid txs get filtered out).",
  whatWrong: "If you assume miniblocks are immutable now, you'll be wrong transactions can be removed during execution if they're invalid or unpayable. This affects indexers: the miniblock proposed ≠ miniblock executed. Always reconcile post-execution."
},
{
  id: 99,
  term: 'Miniblock Header',
  definition: "Miniblock Header is the metadata describing a miniblock includes sender shard, receiver shard, transaction count, type (intra-shard vs cross-shard), and Merkle root of the transactions inside. It's smaller than the full miniblock (which contains actual transaction payloads) and is what gets referenced in execution results and block headers for efficient notarization without re-transmitting full data.",
  whyCare: "Miniblock Headers enable bandwidth optimization. Instead of broadcasting entire miniblocks repeatedly (proposal > metachain > receiver shard), validators just pass Headers around and fetch full data when needed. Post-Supernova, execution results include MiniBlockHeaders arrays to reference what executed, keeping notarization lightweight. For indexers, Miniblock Headers provide quick summaries of cross-shard activity without parsing full transaction lists.",
  whatWrong: "If you parse Miniblock Headers expecting transaction details, you'll find none Headers are metadata only. You need to fetch the full miniblock (or the containing block's body) to get actual transactions."
},
{
  id: 100,
  term: 'MIP (MultiversX Improvement Proposal)',
  definition: "A MIP (MultiversX Improvement Proposal) is a formal document proposing protocol changes, upgrades, or new features. MIPs follow a process: drafted on Agora (MultiversX's governance forum), discussed for at least 15 days, refined based on feedback, then submitted for on-chain voting. If the proposal gets >50% YES votes from staked EGLD holders, it's approved for implementation. Examples: MIP-25 (Andromeda), MIP-27 (Supernova).",
  whyCare: "MIPs are how MultiversX evolves decentrally. Instead of the Foundation unilaterally pushing changes, the community debates and votes. For developers, MIPs signal what's coming reading MIP-27 tells you Supernova's breaking changes months before mainnet activation, giving you time to prepare migrations. For stakers, MIPs let you vote on network direction if you disagree with a proposal (like the controversial tail inflation model in late 2024), you can vote NO and potentially block it.",
  whatWrong: "Submitting a MIP without prior community discussion wastes the 500 EGLD proposal fee (slashed if the proposal fails). Always draft on Agora first, gather feedback, iterate, then formalize."
},
{
  id: 101,
  term: 'Ms (milliseconds)',
  definition: "ms (milliseconds) is a time unit equal to 0.001 seconds, or one-thousandth of a second. Post-Supernova, MultiversX operates on millisecond accuracy for timestamps and block times. With 600ms blocks, the network produces a new block every 0.6 seconds.",
  whyCare: "Millisecond precision powers Supernova's speed. Smart contract functions like `getBlockTimestamp()` now return millisecond values instead of seconds. This affects any time-based logic in your contracts, auctions, vesting schedules, cooldowns, deadlines.",
  whatWrong: "Mixing seconds and milliseconds in the same calculation impacts accuracy. Always verify which unit your time values use, and convert when crossing boundaries between old/new code."
},
{
  id: 102,
  term: 'Multi-signature',
  definition: "Multi-signature (multi-sig) means a signature created by collecting multiple validators' individual signatures into one whole proof. MultiversX uses BLS (Boneh-Lynn-Shacham) multi-signatures in consensus instead of validators each broadcasting separate signatures, the protocol combines them into a single proof that's small and fast to verify. When >2/3 of validators sign a block, their signatures merge into one multi-sig, proving consensus without storing thousands of individual sigs.",
  whyCare: "Multi-signatures keep blockchain bloat manageable. Without them, every block would need to store hundreds of individual validator signatures (400+ validators per shard), massively inflating block sizes and slowing propagation.",
  whatWrong: "Multi-sig isn't a user-facing feature you \"misuse\" directly it's protocol infrastructure. But understanding it matters for security audits and cross-chain bridges. If a bridge accepts blocks without verifying the multi-sig properly (checking >2/3 threshold, validating aggregation math), attackers could forge fake consensus proofs. Always verify multi-sigs cryptographically, don't just trust that \"a signature exists.\""
}
],
'N': [
{
  id: 103,
  term: 'Network Sharding',
  definition: "Network Sharding divides validators into separate groups (shards), each maintaining its own peer-to-peer network and processing transactions independently. Instead of all 1600+ validators syncing with each other globally (which would create high bandwidth overhead), they're split into 4 groups: 400 validators per shard (0, 1, 2) plus metachain. Each shard forms its own subnetwork with intra-shard connections optimized for fast message delivery.",
  whyCare: "Network Sharding is the foundation that makes transaction sharding and state sharding possible. By seperating validators, MultiversX reduces communication issues from O(n²) to O(n/k) where k = number of shards. This keeps bandwidth manageable as the network grows. For builders, network sharding is invisible you broadcast transactions and the protocol routes them to the correct shard automatically. But understanding it helps explain cross-shard latency (shards must communicate via metachain).",
  whatWrong: "Network sharding introduces attack surfaces if all validators in one shard collude, they could compromise that shard's security. MultiversX mitigates this with reshuffling: up to 1/3 of validators rotate between shards each epoch, preventing long-term collusion. If reshuffling stopped, shard capture becomes feasible."
},
{
  id: 104,
  term: 'NFT (Non-Fungible Token)',
  definition: "An NFT (Non-Fungible Token) is a unique digital asset with distinct identification codes and metadata, making it irreplaceable and non-interchangeable. Unlike EGLD or fungible ESDT tokens (where every unit is identical), each NFT is one of a kind. On MultiversX, NFTs are used as special ESDT tokens with `nonce` fields that differentiate individual items within a collection.",
  whyCare: "NFTs enable digital ownership and scarcity on-chain. Artists mint unique artwork, games create in-game items with provable rarity, real-world assets get tokenized with verified authenticity. MultiversX's NFT standard is efficient minting, transferring, and updating NFTs costs at minimal gas. The built-in royalty mechanism ensures artists get paid on secondary sales automatically.",
  whatWrong: "Common mistake: confusing NFT collections with individual NFTs. A collection is the parent token identifier (like `COLLECTION-abc123`), individual NFTs are `COLLECTION-abc123-01`, `COLLECTION-abc123-02`, etc. The nonce suffix differentiates them. If your dApp logic treats the collection ID as a single NFT, transfers and queries break."
},
{
  id: 105,
  term: 'Node',
  definition: "A Node is any computer running MultiversX software that participates in the network. Nodes come in types: validators (stake EGLD, produce blocks, earn rewards), observers (sync blockchain data, serve APIs, no staking required), and seeders (help new nodes bootstrap by providing peer lists). Validators secure consensus, observers support infrastructure, seeders improve network strength.",
  whyCare: "Nodes are the network. Without validators, no blocks get produced. Without observers, explorers and wallets can't query blockchain data. For developers, running observer nodes lets you access blockchain state directly instead of relying on public APIs (which are rate-limited).",
  whatWrong: "Running a validator node without meeting hardware requirements (4 cores, 16GB RAM, SSD) causes rating penalties and jailing. Your node lags, misses consensus, loses rewards."
},
{
  id: 106,
  term: 'Node Reshuffling',
  definition: "Node Reshuffling is the process of randomly redistributing validators across shards at the end of each epoch. Up to 1/3 of validators in every shard get moved to new shards, preventing long-term collusion or targeted attacks.",
  whyCare: "Reshuffling is MultiversX's defense against shard takeover attacks. If validators stayed in the same shard forever, attackers could accumulate stake in one shard over time, eventually controlling >2/3 and compromising that shard's security. By shuffling 1/3 of validators every epoch (~24 hours), the protocol ensures shard composition constantly changes, making coordinated attacks infeasible.",
  whatWrong: "You can't \"misuse\" reshuffling it's automatic. But operators need to prepare for it. If you're running multikey setups (one machine managing keys across multiple shards), reshuffling means your keys move between shards unpredictably. You need observers in all shards so your validator machine can sync to whichever shard its key lands in."
},
{
  id: 107,
  term: 'Nonce',
  definition: "Nonce is a sequential transaction counter tied to each account it tracks how many transactions that account has sent. Every new transaction must have a nonce exactly 1 higher than the previous one (starting from 0 for new accounts). Nonces prevent replay attacks: if someone intercepts your signed transaction, they can't re-broadcast it multiple times because the nonce will mismatch after the first execution.",
  whyCare: "Nonces enforce transaction ordering and prevent double-spends at the account level. Your transactions must execute in nonce order (0, 1, 2, 3...), even if you broadcast them out of sequence validators will only accept the next expected nonce. This creates dependencies. For dApp builders, managing nonces is important when sending multiple transactions at a go, query the account's current nonce, increment locally for each tx, don't rely on the network to auto-calculate.",
  whatWrong: "Sending transactions with the wrong nonce causes failures. Too low? Rejected immediately (nonce already used). Too high? Sits in mempool forever waiting for earlier nonces to execute. If you broadcast nonces 1, 2, 4 (skipping 3), nonce 4 never executes until you fill the gap with nonce 3."
},
{
  id: 108,
  term: 'Nonce Gap',
  definition: "A Nonce Gap occurs when transactions from an account have missing nonce values in sequence. Example: account sends nonces 10, 11, 13 (skipping 12). The gap at 12 blocks nonce 13 from executing until 12 arrives. Nonce gaps commonly happen when transactions are broadcast out of order, get lost in transit, or fail validation before reaching the mempool.",
  whyCare: "Nonce gaps halt your transaction flow. If you're sending multiple transactions rapidly and one fails silently, all subsequent txs sit unprocessed. This is especially painful for automated systems (bots, payment processors, dApp backends) one missed nonce cascades into delays for everything after it. Post-Supernova, Leaders track nonce gaps via virtual state breadcrumbs to avoid including non-executable transactions in proposals, but gaps still prevent execution until filled.",
  whatWrong: "Ignoring nonce gaps creates false \"transaction stuck\" reports. Users complain their tx never confirmed, but it's actually waiting on an earlier nonce that failed. If you build a transaction broadcasting system, always validate nonces incrementally and handle failures immediately."
},
{
  id: 109,
  term: 'Normal Execution',
  definition: "Normal Execution refers to standard, synchronous transaction processing where execution happens immediately after consensus in the same block.",
  whyCare: "Understanding Normal vs Scheduled Execution matters when auditing pre-Supernova contracts or migrating code. Some contracts explicitly flagged certain calls as \"scheduled\" to avoid blocking consensus. Post-Supernova, the distinction mostly disappears all execution is decoupled from consensus via the propose-then-execute flow, so the old \"scheduled\" workaround is unnecessary. If your contracts have remnants of scheduled execution logic, review whether they're still needed or can be simplified.",
  whatWrong: "Assuming Normal Execution semantics (immediate results in the same block) post-Supernova breaks indexers and explorers."
},
{
  id: 110,
  term: 'Notarization',
  definition: "Notarization is the process of officially recording execution results in a block Header, making them part of the canonical chain.",
  whyCare: "Notarization is what makes execution results final and trustworthy. Until results are notarized, they're pending validators executed the block, but the outcome isn't yet part of the chain's immutable history. For cross-shard transactions, metachain notarization is the critical finality step: your shard 0 > shard 1 transfer isn't complete until the metachain notarizes both sides. Bridges and payment processors must wait for notarization before releasing funds, or they risk accepting results that get orphaned.",
  whatWrong: "Trusting unnotarized results causes double-spend vulnerabilities. If you accept a transaction as \"done\" the moment it executes in a shard, but before metachain notarization, an attacker could exploit reorg scenarios to reverse the execution. Always check that results are notarized (included in a subsequent block Header and signed by validators) before considering them final."
},
{
  id: 111,
  term: 'Notarized',
  definition: "Notarized means officially confirmed and recorded in the blockchain specifically, that execution results or cross-shard operations have been embedded in a block Header with >2/3 validator signatures. When something is notarized, it's immutable and part of the canonical chain. Pre-notarization, results are provisional; post-notarization, they're final.",
  whyCare: "\"Notarized\" is the status threshold for finality. Until execution results are notarized, they're just \"this is what validators agreed on, but it's not official yet.\" Once notarized (included in a Header that's been finalized), the results become permanent. For developers, notarization status determines when you can trust state changesndon't update your dApp's UI or release funds until relevant results are notarized.",
  whatWrong: "Confusing \"executed\" with \"notarized\" creates premature finality assumptions. A transaction can execute successfully in block 1000, but if its results aren't notarized until block 1001, querying at block 1000 won't show the outcome yet. Your dApp might display \"transaction failed\" when it's actually pending notarization. Always check notarization status via APIs (LastExecutionResult field) before rendering UI or triggering dependent actions."
}
],
'O': [
{
  id: 112,
  term: 'Orphan Rate',
  definition: "The orphan rate is the percentage of blocks that were produced but did not end up on the canonical chain because another valid block won the consensus race.",
  whyCare: "In distributed networks, multiple validators can propose blocks around the same time. Some blocks are valid but simply lose the race. Tracking orphan rate helps measure network efficiency and health.",
  whatWrong: "A high orphan rate may signal network latency, poor block propagation, or validator misconfiguration. Ignoring it can hide performance issues that reduce throughput or fairness."
},
{
  id: 113,
  term: 'Over-estimation',
  definition: "Over-estimation happens when you predict more gas than a transaction or contract actually needs.",
  whyCare: "Gas estimation is based on probability. Over-estimation is often safer than under-estimation because it prevents execution failure.",
  whatWrong: "Consistently over-estimating gas can lead to unnecessarily high fees and poor UX. While unused gas is refunded, fee caps and user perception still matter."
},
{
  id: 114,
  term: 'Overhead',
  definition: "Overhead is the extra computational, memory, or networking cost required to manage the system beyond actual transaction execution.",
  whyCare: "Consensus, security checks, sharding coordination, and metadata tracking all introduce necessary overhead to keep the network safe and synchronized.",
  whatWrong: "Ignoring overhead can lead to unrealistic performance expectations or poorly optimized contracts and nodes."
}
],
'P': [
{
  id: 115,
  term: 'Parallelization',
  definition: "Parallelization is the ability to run multiple operations at the same time, rather than sequentially.",
  whyCare: "It significantly improves throughput and scalability. Supernova relies a lot on parallel execution to process more transactions efficiently.",
  whatWrong: "Assuming everything is safely parallelizable can introduce race conditions or inconsistent state updates if dependencies aren't respected."
},
{
  id: 116,
  term: 'Partial Mini Blocks',
  definition: "Partial mini blocks are miniblocks that contain only a subset of execution results, leaving the rest to be completed later.",
  whyCare: "They were an interim mechanism to handle execution delays in earlier designs.",
  whatWrong: "They complicate reasoning about execution completeness and finality. For this reason, they are being removed in Supernova."
},
{
  id: 117,
  term: 'Passive Node',
  definition: "A passive node is a network participant that does not validate blocks but still syncs data and serves queries.",
  whyCare: "It allows users, explorers, and analytics tools to interact with the network without the cost or responsibility of validation.",
  whatWrong: "Treating a passive node like a validator can lead to incorrect assumptions about consensus participation or authority."
},
{
  id: 118,
  term: 'Pending',
  definition: "Pending means a transaction or execution result is waiting to be processed, executed, or notarized.",
  whyCare: "Blockchain processing is asynchronous. Pending states reflect work that is valid but not yet finalized.",
  whatWrong: "Assuming \"pending\" means \"failed\" or \"successful\" leads to bad UX and premature logic in dApps."
},
{
  id: 119,
  term: 'Performance',
  definition: "Performance measures how fast and efficiently the network processes transactions, executes code, and reaches finality.",
  whyCare: "Performance determines user experience, scalability, and real-world usability.",
  whatWrong: "Looking only at raw TPS without considering latency, finality, or consistency gives a distorted picture."
},
{
  id: 120,
  term: 'PoS (Proof of Stake)',
  definition: "Proof of Stake is a consensus mechanism where validators are selected based on staked tokens.",
  whyCare: "It improves energy efficiency, security, and decentralization.",
  whatWrong: "Misunderstanding PoS can lead to incorrect assumptions about rewards, penalties, or validator behavior."
},
{
  id: 121,
  term: 'Processing Fee',
  definition: "The processing fee is the cost paid to execute a transaction or smart contract.",
  whyCare: "It compensates validators for computation and prevents spam.",
  whatWrong: "Underpaying causes execution failure; overpaying hurts UX and efficiency."
},
{
  id: 122,
  term: 'Proof Creation',
  definition: "Proof creation is the process of generating cryptographic evidence that something happened correctly (execution, agreement, inclusion).",
  whyCare: "It enables trustless verification across nodes, shards, and external consumers.",
  whatWrong: "Incorrect proofs break verification, leading to rejected blocks or invalid state assumptions."
},
{
  id: 123,
  term: 'Propagation',
  definition: "Propagation is how transactions, blocks, and metadata spread across the network.",
  whyCare: "Fast and reliable propagation ensures validators see the same data quickly, reducing forks and orphan blocks.",
  whatWrong: "Poor propagation increases orphan rate, latency, and consensus instability."
},
{
  id: 124,
  term: 'Proposal',
  definition: "A Proposal is a block suggested by a validator (the Leader) during their assigned round. The Leader gathers pending transactions from the mempool, packages them into a block structure (including cross-shard miniblocks if applicable), and broadcasts the Proposal to all other validators for voting.",
  whyCare: "Proposals drive block production. Every new block starts as a Proposal from the selected Leader. The quality of Proposals matters if a Leader includes invalid transactions or constructs malformed blocks, validators reject the Proposal and the round fails (the Leader loses rating points).",
  whatWrong: "If a Leader proposes invalid blocks repeatedly (wrong nonce, bad signatures, nonce gaps in transactions), they get penalized heavily rating drops fast due to compounding penalties, leading to jailing."
},
{
  id: 125,
  term: 'Propose-then-Execute',
  definition: "Propose-then-Execute (shorthand for Propose/Vote-then-Execute) is Supernova's new consensus model where validators vote on block Proposals before execution happens. Leaders propose blocks without executing, validators vote immediately, consensus finalizes, then execution runs in the background and results get notarized in the next block.",
  whyCare: "Propose-then-Execute is what enables sub-second finality. By decoupling execution from consensus, validators don't wait for slow computation they vote on block structure validity (correct nonces, signatures, gas limits) and finalize instantly.",
  whatWrong: "If you build tooling expecting execution results in the same block as the Proposal (old Execute-then-Propose assumption), Supernova breaks you. Post-Supernova, a block's Header references previous execution results, not its own. Always check `LastExecutionResult` to see which block's execution is being referenced."
},
{
  id: 126,
  term: 'Propose/Vote-then-Execute',
  definition: "Propose/Vote-then-Execute is the full formal name for Supernova's consensus model (often shortened to Propose-then-Execute). The sequence: (1) Leader proposes a block, (2) validators vote on the Proposal's structural validity, (3) >2/3 votes = consensus finalized, (4) execution happens afterward, (5) results notarized in the next block.",
  whyCare: "Propose/Vote-then-Execute is what enables sub-second finality. By decoupling execution from consensus, validators don't wait for slow computation they vote on block structure validity (correct nonces, signatures, gas limits) and finalize instantly.",
  whatWrong: "If you build tooling expecting execution results in the same block as the Proposal (old Execute-then-Propose assumption), Supernova breaks you. Post-Supernova, a block's Header references previous execution results, not its own. Always check `LastExecutionResult` to see which block's execution is being referenced."
},
{
  id: 127,
  term: 'Proposer',
  definition: "Proposer (same as Leader) is the validator selected to construct and broadcast a block during a given round. Proposer selection is deterministic but rotates based on the previous block's randomness and validator set, the protocol picks which validator becomes Proposer for the next round. The Proposer's responsibilities: gather pending transactions from mempool, package them (including cross-shard miniblocks), sign the Proposal, and broadcast it to all other validators for voting.",
  whyCare: "Being selected as Proposer is more rewarding you collect transaction fees from the block you propose. But it's also riskier: if your Proposal fails (invalid structure, late delivery, network issues), you lose rating points (0.92592 per failed proposal, compounding with repeated failures). Successful proposals gain only 0.23148 points, so you need 4 successful proposals to offset 1 failure. This asymmetry keeps Proposers honest and performant. Post-Supernova, Proposers no longer execute before proposing, reducing their workload and speeding up block production.",
  whatWrong: "If your validator has poor network connectivity or low resources, being selected as Proposer becomes a liability you might miss your window to broadcast, causing a failed round and rating loss."
},
{
  id: 128,
  term: 'Protocol',
  definition: "The Protocol is the complete set of rules, algorithms, and standards that govern how MultiversX operates consensus mechanisms (BFT, SPoS), block production (propose-then-execute), transaction validation, sharding logic, gas pricing, reward distribution, everything. It's the codified social contract that all nodes enforce. Protocol upgrades (like Andromeda, Barnard, Supernova) change these rules through governance proposals (MIPs) followed by coordinated hard forks.",
  whyCare: "The Protocol determines what's possible on MultiversX. Want sub-second finality? Protocol upgrade (Supernova). Want adaptive inflation? Protocol change via governance vote. Understanding the Protocol helps you reason about security guarantees (BFT tolerates ≤1/3 Byzantine nodes), performance limits (gas capacity per block), and economic incentives (validator rewards, fee burns). For builders, Protocol changes often require code migrations if your dApp hardcodes assumptions that the Protocol breaks, your app stops working post-upgrade.",
  whatWrong: "Ignoring Protocol changes destroys compatibility. If Supernova activates and you haven't migrated your contracts to handle millisecond timestamps, your time-based logic breaks. If you build bridges or oracles without understanding the Protocol's finality rules, you risk accepting invalid state."
}
],
'Q': [
{
  id: 129,
  term: 'Quorum',
  definition: "Quorum is the minimum number (or weight) of validators required to make a decision or finalize a block. On MultiversX, quorum is >2/3 of the consensus group if 400 validators participate, you need at least 267 signatures for quorum.",
  whyCare: "Quorum guarantees consensus safety. Without it, malicious validators could finalize conflicting blocks. The >2/3 threshold ensures that as long as ≤1/3 of validators are faulty/offline, the network still makes progress and decisions are irreversible. For governance, quorum also determines whether proposals pass if a MIP doesn't reach quorum (minimum participation), it fails regardless of YES/NO ratio.",
  whatWrong: "If quorum thresholds are set too low (say, simple majority 51%), Byzantine attackers controlling >33% stake could violate safety by finalizing conflicting blocks. If set too high (say, 90%), liveness suffers network stalls whenever a few validators go offline."
}
],
'R': [
{
  id: 130,
  term: 'Randomness',
  definition: "Randomness is how the network generates unpredictable values for security-critical decisions like which validator becomes Leader this round, which validators get shuffled between shards each epoch, all the stuff that needs to be fair and unmanipulated. MultiversX uses BLS signatures from consensus rounds as a randomness source, making it deterministic (everyone agrees on the value) but unbiased (no single validator can rig it).",
  whyCare: "Without solid randomness, the whole system falls apart. Imagine if attackers could predict who'd be Leader three rounds from now they'd prepare attacks in advance, target specific validators, maybe even manipulate which shard their nodes land in during reshuffling. Unpredictable randomness keeps everyone guessing, which keeps everyone honest.",
  whatWrong: "If attackers find a way to bias randomness even slightly security crumbles fast. A malicious Leader who can predict future randomness values could game validator selection, stacking shards with colluding nodes over time until they control enough to compromise consensus. MultiversX's BLS-based approach prevents this because >2/3 of validators contribute to each randomness value, making solo manipulation impossible."
},
{
  id: 131,
  term: 'Reactive Down-adjustment',
  definition: "Reactive Down-adjustment is an automatic mechanism that reduces per-block gas capacity when the network detects proposal > result execution gaps (when execution lags behind consensus). If validators can't finish executing proposed blocks fast enough, the Execution-Result Inclusion Estimator (EIE) dynamically lowers the gas limit for future blocks, reducing load until execution catches up. It's a safety valve preventing runaway lag from stalling the network.",
  whyCare: "Reactive Down-adjustment protects liveness under stress. Without it, sustained high gas usage could cause execution to fall further and further behind Proposals, eventually breaking notarization. For dApp builders, this means during peak congestion, effective throughput might drop temporarily transactions queue longer, gas prices spike due to competition for reduced block space.",
  whatWrong: "You can't \"misuse\" Reactive Down-adjustment directly as it's automatic. But understanding it matters for capacity planning. If your dApp generates massive gas spikes (hundreds of concurrent heavy contract calls), you could trigger down-adjustments, throttling not just your txs but everyone's."
},
{
  id: 132,
  term: 'Real Gas',
  definition: "Real Gas ( or Gas Used) is the precise amount of gas consumed during transaction execution, as opposed to Estimated Gas. Pre-Supernova, most transactions used Real Gas for block capacity calculations. Post-Supernova, blocks are filled based on Estimated Gas (predicted usage), and Real Gas is measured afterward during execution. The difference matters for gas penalties if your Gas Limit is >2× Real Gas, you get penalized.",
  whyCare: "Real Gas determines your actual transaction cost and whether you trigger penalties. If your contract call's Real Gas is 100,000 but you set Gas Limit = 300,000 (3× overestimate), you pay extra due to gross over-estimation penalties (post-Barnard, threshold is 2×). Real Gas also reveals optimization opportunities if your contract consistently uses less Real Gas than expected, you're either overestimating (wasting fees) or there's room to simplify the code further.",
  whatWrong: "Ignoring Real Gas vs Estimated Gas differences causes budgeting errors. If you design a dApp assuming \"gas costs X\" based on estimates but Real Gas is consistently 50% lower, you're overpaying users and losing competitiveness. Conversely, if Real Gas spikes unexpectedly (due to state changes, congestion, or execution complexity), txs fail mid-execution."
},
{
  id: 133,
  term: 'Receipts Hash',
  definition: "Receipts Hash is a single cryptographic fingerprint of every transaction receipt in a block success/fail status, gas consumed, contract logs, error messages, all compressed into one 32-byte hash. Imagine taking a photo of a library's entire card catalog and reducing it to a barcode, anyone can verify the barcode matches the catalog without storing the whole thing.",
  whyCare: "Receipts Hash lets you prove transaction outcomes without trusting data sources. Say you're running a bridge and need proof that \"transaction X succeeded in block Y\" fetch the receipt, compute its hash, compare to the Receipts Hash in block Y's header. Match? Safe. No match? Someone's lying. This is important for cross-chain operations where you can't afford to trust middlemen.",
  whatWrong: "Accepting receipts without verifying them against Receipts Hash is asking to get scammed. Attackers can fabricate fake receipts showing transactions that never happened or outcomes that never occurred. Always recompute the Merkle root from provided receipt data and check it against the on-chain Receipts Hash. If you skip this step, you're trusting blindly never a good move when real money's involved."
},
{
  id: 134,
  term: 'Result Notarization',
  definition: "Result Notarization is the process of embedding execution outcomes into a block Header, making them part of the canonical chain. Post-Supernova, when block N executes, its results aren't immediately on-chain they get notarized in block N+1's Header with >2/3 validator signatures. This creates an irreversible record that execution happened and what the outcome was (state root, gas used, receipts hash, etc.).",
  whyCare: "Result Notarization is what makes execution outcomes final and trustworthy. Until results are notarized, they're just \"validators agreed to this, but it's not official yet.\" Once notarized (embedded in a Header that's been signed by >2/3 validators), the results become permanent blockchain history no one can dispute them. For cross-shard transactions, metachain notarization is the needed checkpoint that confirms both sides of the transfer executed correctly before funds are released.",
  whatWrong: "If you trust execution results before notarization, you risk accepting provisional data that could get orphaned during reorgs or network instability. Always wait for notarization confirmation before updating UI, releasing funds, or triggering dependent operations."
},
{
  id: 135,
  term: 'Root Hash',
  definition: "Root Hash is the blockchain's state fingerprint with one hash representing every account balance, every smart contract's storage, every piece of state at a specific moment. Change one tiny detail (add 0.001 EGLD to an account) and the Root Hash becomes completely different, instantly revealing the change.",
  whyCare: "Root Hash lets thousands of validators confirm they agree on state without comparing terabytes of data byte-by-byte. Two validators compute Root Hash independently if they match, their states are identical; if they don't, something's wrong and needs investigation. It's the foundation of how distributed networks stay synchronized without constant, bandwidth-crushing comparisons.",
  whatWrong: "Skipping Root Hash verification when syncing nodes or accepting cross-chain proofs is how you get fed fake state. Malicious nodes could send you invented account balances or contract storage claiming \"this is the real state,\" and without verifying the Root Hash, you'd accept it. Always recompute from raw data and compare trust, but verify cryptographically."
},
{
  id: 136,
  term: 'Round',
  definition: "A Round is a single consensus cycle during which validators attempt to produce and finalize one block. Each Round has a fixed duration (6 seconds pre-Supernova, 600ms post-Supernova) and follows the same pattern: (1) select consensus group and Leader, (2) Leader proposes block, (3) validators vote, (4) >2/3 votes = block finalized, (5) execution happens. If a Leader fails to propose or consensus isn't reached, the Round ends empty, no block added and the next Round begins immediately.",
  whyCare: "Rounds are the heartbeat of the blockchain. Shorter Rounds = faster finality and higher throughput potential. Supernova's 600ms Rounds enable ~1,666 blocks/shard/hour (vs ~600 blocks/hour pre-Supernova), dramatically increasing transaction capacity. Rounds also determine epoch length: MultiversX targets 24-hour epochs, so the number of Rounds per epoch adjusts based on Round duration (14,400 Rounds at 6s, 144,000 Rounds at 600ms).",
  whatWrong: "You can't \"misuse\" Rounds directly they're protocol-defined. But understanding them matters for capacity planning. If your dApp generates burst traffic (thousands of concurrent txs), you need to know how many Rounds it takes to clear that backlog. At 600ms Rounds with 1.2B estimated gas per block, you can process ~2B gas/second/shard. If your contracts consume 100M gas each, that's ~20 calls/second/shard max. Design accordingly or transactions queue up and users complain about slow confirmations."
},
{
  id: 137,
  term: 'RPC (Remote Procedure Call)',
  definition: "RPC (Remote Procedure Call) is the communication method that lets external applications interact with blockchain nodes via standardized API requests. Instead of running your own node and querying its database directly, you send HTTP requests to an RPC endpoint (like `https://api.multiversx.com`) asking for data (account balances, transaction status, block details) or submitting transactions. The node executes the request and returns a structured JSON response.",
  whyCare: "RPC is how wallets, explorers, dApps, and scripts talk to the blockchain. Without RPC, you'd need to parse raw blockchain data yourself and that's painfully slow and complex. MultiversX's public RPC endpoints (`api.multiversx.com`, `gateway.multiversx.com`) are free but rate-limited (5 requests/IP/sec). For production apps, you'll want a dedicated RPC infrastructure (run your own observer nodes or use paid providers like xSpectator) to avoid hitting limits during peak traffic.",
  whatWrong: "Spamming public RPC endpoints with thousands of requests/second gets you rate-limited or IP-banned. Always respect rate limits and implement exponential backoff for retries. Also if you trust RPC responses blindly, they could lie about state (fake balances, altered transaction history). For high-stakes operations (bridges, payments), verify RPC responses against multiple nodes or run your own trusted infrastructure. Also, don't hardcode single RPC URLs if that endpoint goes down, your app breaks. Use fallback lists."
}
],
'S': [
{
  id: 138,
  term: 'Safety Margin (μ)',
  definition: "Safety Margin (μ, Greek letter mu) is a buffer multiplier (default 1.1 or 10%) added to execution time estimates in the Execution-Result Inclusion Estimator (EIE). When calculating how many execution results can be notarized in a block, the EIE computes estimated execution time, then multiplies by (1 + μ) to account for slower-than-average validators. This ensures even min-spec hardware has enough time to finish execution before the next block arrives.",
  whyCare: "Safety Margin protects liveness under real-world conditions. If the EIE used raw execution estimates without buffers, validators running at the edge of min-spec performance would constantly lag behind, creating notarization delays and reducing throughput. The 10% buffer gives breathing room for CPU variability, network hiccups, or temporary load spikes.",
  whatWrong: "Setting μ too low (say, 0% buffer) causes frequent execution lag validators can't finish in time, notarization falls behind, and the network throttles via Reactive Down-adjustment. Setting it too high (say, 50% buffer) wastes capacity blocks could safely include more results, but the overly conservative estimate leaves throughput on the table. The current 10% default is tuned based on testnet data showing min-spec validators typically execute within 90% of estimated time under normal load."
},
{
  id: 139,
  term: 'Scheduled Execution',
  definition: "Scheduled Execution was a pre-Supernova mechanism where heavy or cross-shard transactions could opt into deferred processing instead of executing in sync during block proposal, they'd be flagged for execution in the next block, giving validators more time without blocking consensus. Post-Supernova, Scheduled Execution is deactivated because the new propose-then-execute model makes all execution asynchronous (not synced) by default.",
  whyCare: "If you're auditing or migrating pre-Supernova contracts, you might encounter \"scheduled\" execution flags or logic. Post-Supernova, these unnecessary execution always happens after consensus, so the old workaround (deferring heavy ops to avoid blocking proposals) is built into the protocol now. Understanding Scheduled Execution helps you clean up legacy code and simplify contract logic that was designed around the old Execute-then-Propose bottleneck.",
  whatWrong: "confusing Scheduled Execution with the new propose-then-execute flow. They're different concepts solving the same problem (execution not blocking consensus), but the implementation changed completely. Don't try to port old scheduled logic to Supernova; just delete it and trust the new model."
},
{
  id: 140,
  term: 'SDK (Software Development Kit)',
  definition: "An SDK (Software Development Kit) is a collection of libraries, tools, and documentation that simplifies building applications on MultiversX. Instead of manually crafting API requests and handling cryptographic signing, SDKs provide high-level functions like `sendTransaction()`, `querySmartContract()`, `getAccountBalance()` handling the complexity behind clean interfaces. MultiversX maintains official SDKs in multiple languages: JavaScript/TypeScript (sdk-js), Python (sdk-py), Go (sdk-go), and more.",
  whyCare: "SDKs save massive development time. Without them, you'd reinvent the wheel for every project manually computing transaction hashes, signing with ECDSA, encoding data for smart contracts, parsing API responses. SDKs abstract this complex work, letting you focus on business logic instead of protocol internals. They also stay updated with protocol changes (like Supernova's millisecond timestamps or new Header schemas), so upgrading your SDK version often handles migrations automatically.",
  whatWrong: "Using outdated SDK versions causes compatibility breaks. If Supernova ships and you're still on an old SDK that assumes second-level timestamps or pre-Supernova block schemas, your app silently produces wrong data or crashes. Always pin SDK versions in production (don't use \"latest\"), test upgrades in staging, and read changelogs before updating."
},
{
  id: 141,
  term: 'Selection',
  definition: "Selection is the process where a block Leader (Proposer) chooses which pending transactions from the mempool to include in their block proposal. Pre-Supernova, Leaders executed transactions first, then selected based on what fit within gas limits. Post-Supernova, Leaders select without executing using estimated gas and virtual state tracking (breadcrumbs) to predict which txs are executable, package them into a proposal, then execution happens afterward.",
  whyCare: "Selection determines transaction inclusion speed and fairness. Leaders prioritize txs by gas price (higher fees = faster inclusion) and nonce order (must be sequential per account). Post-Supernova's virtual state tracking means Leaders know which txs are non-executable (nonce gaps, insufficient balance for fees) and skip them, avoiding wasted block space.",
  whatWrong: "If Leaders ignore virtual state and blindly select transactions, they'll include non-executable txs (wrong nonces, unpayable fees), which get filtered out during execution, wasting block capacity. Post-Supernova's breadcrumb system fixes this Leaders derive per-account state from pending proposals and only select executable txs. For users, understanding Selection is important when broadcasting transactions: if you send nonces out of order or with insufficient balance, Leaders skip your txs, and they sit in the mempool indefinitely."
},
{
  id: 142,
  term: 'Selection Session',
  definition: "Selection Session is a temporary virtual state snapshot that Leaders use during transaction selection. It derives per-account tuples (`{address, initialNonce, initialBalance, consumedBalance}`) from the current blockchain state plus pending proposals tracked using breadcrumbs. The Leader uses this virtual state to simulate which transactions are executable without actually running them, enabling Selection in the propose-then-execute model where execution happens after proposals.",
  whyCare: "Selection Sessions make propose-then-execute possible. Without them, Leaders couldn't know which transactions are valid (correct nonces, sufficient balances) before executing they'd blindly select txs, half would fail during execution, wasting block space.",
  whatWrong: "Selection Sessions rely on accurate breadcrumb tracking. If a Leader's mempool has stale or corrupt breadcrumbs (missing `onProposedBlock` or `onExecutedBlock` notifications), the virtual state diverges from reality, causing Selection to include non-executable txs or skip valid ones. Validators must ensure their mempool subscriptions work correctly, or Selection breaks."
},
{
  id: 143,
  term: 'Selection Tracker',
  definition: "Selection Tracker is the mempool component that maintains breadcrumbs for all pending proposals and executions, enabling virtual state derivation during Selection. It subscribes to two notifications: `onProposedBlock` (when a block is proposed) and `onExecutedBlock` (when execution finishes). For each notification, it extracts sender/relayer addresses, compiles breadcrumbs (first/last nonce, consumed balance), and stores them. Leaders query the Selection Tracker to build Selection Sessions.",
  whyCare: "Selection Tracker prevents Leaders from re-selecting already-proposed transactions, which would waste block space and create execution conflicts. By tracking \"this account sent nonces 5-7 in pending proposal X,\" the tracker ensures subsequent Leaders skip those nonces and select starting from nonce 8.",
  whatWrong: "If the Selection Tracker misses notifications (network lag, validator bugs), breadcrumbs become incomplete, and Leaders make bad Selection decisions either re-selecting already-proposed txs (wasting space) or skipping valid txs (reducing throughput). Validators must ensure their mempool's notification pipeline is reliable."
},
{
  id: 144,
  term: 'Sender',
  definition: "A Sender is the account that initiates a transaction. It provides the nonce, signs the transaction, pays the gas fees, and authorizes any resulting state changes. In MultiversX, the sender is always uniquely identified by its address and nonce sequence.",
  whyCare: "The sender defines transaction ordering and validity. Nonces are strictly tied to the sender, so execution correctness, replay protection, and account balance updates all relies on the sender being tracked accurately.",
  whatWrong: "Confusing sender with relayer or receiver leads to incorrect assumptions about who pays fees or controls execution. Mismanaging sender nonces causes rejected transactions, stuck queues, or apparent \"missing\" transfers."
},
{
  id: 145,
  term: 'Shard',
  definition: "A shard is a partition of the MultiversX network responsible for processing a subset of accounts, transactions, and state. Each shard runs its own consensus and produces its own blocks, while remaining connected to the overall network.",
  whyCare: "Shards are the foundation of scalability. Understanding which shard an account or contract lives on explains execution latency, cross-shard behavior, and why some operations are asynchronous.",
  whatWrong: "Assuming a single global execution context leads to incorrect expectations about transaction ordering and finality. Developers may mistakenly assume immediate state visibility across shards."
},
{
  id: 146,
  term: 'Shard Takeover',
  definition: "A Shard Takeover is a theoretical attack where a malicious actor gains control over consensus within a single shard, potentially attempting to manipulate execution or ordering within that shard.",
  whyCare: "MultiversX's security model strictly defends against shard-local attacks through validator rotation, randomness, and cross-shard notarization. Understanding shard takeover clarifies why these mechanisms exist.",
  whatWrong: "Overestimating shard autonomy can lead to incorrect security assumptions. A shard alone cannot finalize malicious state without metachain and quorum protection."
},
{
  id: 147,
  term: 'Sharding',
  definition: "Sharding is the technique of dividing the blockchain into multiple parallel parts (shards), each processing transactions and maintaining state independently while remaining cryptographically connected.",
  whyCare: "Sharding enables high throughput and scalability without sacrificing decentralization. Supernova builds on sharding to decouple execution and consensus efficiently.",
  whatWrong: "Treating shards as isolated blockchains ignores cross-shard coordination, notarization, and finality rules leading to incorrect mental models."
},
{
  id: 148,
  term: 'SinglePass Compiler',
  definition: "The SinglePass Compiler is a fast WebAssembly compiler used to execute smart contracts efficiently by compiling code in a single pass rather than multiple optimization stages.",
  whyCare: "Execution speed matters. SinglePass reduces execution latency, which directly improves block processing time and overall network responsiveness.",
  whatWrong: "Assuming it performs heavy optimizations can lead to inefficient contract design. It prioritizes speed over intense optimization."
},
{
  id: 149,
  term: 'Smart Contract',
  definition: "A Smart Contract is programmable code deployed on the blockchain that executes deterministically in response to transactions, modifying state according to predefined logic.",
  whyCare: "Smart contracts are the backbone of dApps. Their execution model, gas costs, and state interactions are central to building on MultiversX.",
  whatWrong: "Assuming contracts behave like off-chain programs leads to errors: execution is metered, asynchronous across shards, and subject to finality rules."
},
{
  id: 150,
  term: 'SPoS (Secure Proof of Stake)',
  definition: "SPoS is MultiversX's consensus mechanism that combines stake-weighted validator selection with randomness and rapid consensus rounds to achieve security and scalability.",
  whyCare: "SPoS explains how validators are chosen, how blocks are finalized quickly, and why the network remains secure even under different compromising conditions.",
  whatWrong: "Confusing SPoS with generic PoS hides important details like shard-level consensus, validator rotation, and quorum guarantees."
},
{
  id: 151,
  term: 'Staker',
  definition: "A Staker is a user who locks EGLD tokens to participate in securing the network and earn rewards, either directly or through delegation.",
  whyCare: "Stakers underpin network security and validator rewards. Their behavior influences decentralization and economic stability.",
  whatWrong: "Misunderstanding staking mechanics can lead to unexpected lockups, delayed withdrawals, or incorrect reward expectations."
},
{
  id: 152,
  term: 'State',
  definition: "State is the current snapshot of all account balances, nonces, smart contract storage, and metadata at a given point in the blockchain.",
  whyCare: "Every transaction and contract execution reads from and writes to state. Understanding state explains why execution order and finality matter.",
  whatWrong: "Assuming state updates are immediate or global leads to race conditions, stale reads, and incorrect UI behavior."
},
{
  id: 153,
  term: 'State Sharding',
  definition: "State Sharding is the distribution of blockchain state across multiple shards so no single shard stores or processes the entire state.",
  whyCare: "It enables scalability by reducing per-node storage and computation requirements while preserving overall consistency.",
  whatWrong: "Ignoring state sharding leads developers to assume synchronous access to all state, which breaks in cross-shard scenarios."
},
{
  id: 154,
  term: 'State Transitions',
  definition: "State transitions are the deterministic changes applied to the global blockchain state when transactions, smart contracts, or protocol actions are executed. They include balance updates, nonce increments, storage writes, and contract state mutations.",
  whyCare: "State transitions are the source of truth for correctness. In Supernova's propose-then-execute model, selection and execution must agree on the same transition results. Any mismatch breaks determinism and invalidates blocks.",
  whatWrong: "If validators assume outdated state (e.g., due to missing breadcrumbs or incorrect virtual state), transitions diverge. This causes failed executions, rejected blocks, or inconsistent state across validators."
},
{
  id: 155,
  term: 'Sub-second Finality',
  definition: "Sub-second finality means a transaction becomes irreversible in less than a second once consensus is reached and execution is completed.",
  whyCare: "It enables real-time UX (payments, games, DeFi actions) without waiting multiple blocks. It's a key performance claim of MultiversX under Supernova.",
  whatWrong: "Finality ≠ inclusion. A transaction may be selected or proposed but not yet final. Assuming finality too early can lead apps to show confirmed states that later fail execution."
},
{
  id: 156,
  term: 'Succinct',
  definition: "Succinct refers to representing information in a compact form that preserves meaning while minimizing size (e.g., hashes, Merkle roots, receipts hashes).",
  whyCare: "Succinct data keeps blocks small, speeds up verification, and reduces network load, vbvery important for high throughput and low latency.",
  whatWrong: "Over-compression or missing context can make debugging, auditing, or replaying state transitions difficult. Validators rely on correctness, not just compactness."
},
{
  id: 157,
  term: 'Synchronous',
  definition: "Synchronous operations are steps that must complete in a strict order, where the next step depends on the result of the previous one.",
  whyCare: "In Supernova, execution is synchronous with respect to selected transactions. Ordering guarantees that state transitions are deterministic across validators.",
  whatWrong: "Treating synchronous logic as async can cause race conditions, invalid state assumptions, or execution mismatches between validators."
},
{
  id: 158,
  term: 'Syncing',
  definition: "Syncing is the process by which a node catches up to the current blockchain state by downloading blocks, executing state transitions, and verifying consensus.",
  whyCare: "Validators must be fully synced to propose, select, and execute correctly. Partial sync = bad selection decisions.",
  whatWrong: "A poorly synced node may miss proposals, execution results, or breadcrumbs leading to invalid blocks or wasted participation."
}
],
'T': [
{
  id: 159,
  term: 'T_gas',
  definition: "T_gas represents the time cost per gas unit (e.g., 1 nanosecond per gas), translating computational work into real execution time.",
  whyCare: "It links gas limits to real-world performance. Reactive gas mechanisms rely on T_gas to keep block execution within time bounds.",
  whatWrong: "Incorrect assumptions about T_gas can lead to overfilled blocks, execution overruns, or forced gas down-adjustments."
},
{
  id: 160,
  term: 'Testnet',
  definition: "A testnet is a non-production MultiversX network used for testing protocol changes, smart contracts, and validator behavior.",
  whyCare: "Supernova features and breaking changes land on testnet first. It's where assumptions are validated before mainnet impact.",
  whatWrong: "Treating testnet behavior as final can lead to incorrect production assumptions. Parameters and guarantees may differ."
},
{
  id: 161,
  term: 'Throughput',
  definition: "Throughput is the number of transactions the network can process per unit of time, influenced by sharding, gas limits, and execution speed.",
  whyCare: "Supernova's redesign directly targets throughput by decoupling selection from execution and improving mempool efficiency.",
  whatWrong: "Maximizing throughput without respecting execution limits causes failed blocks, congestion, or gas down-adjustments."
},
{
  id: 162,
  term: 'Time-to-Finality',
  definition: "Time-to-finality is the elapsed time between transaction submission and irreversible confirmation on-chain.",
  whyCare: "It's the actual UX metric users feel. Sub-second finality aims to minimize this under normal network conditions.",
  whatWrong: "Apps may assume instant finality on submission or proposal, leading to premature UI confirmations."
},
{
  id: 163,
  term: 'Timestamp',
  definition: "A timestamp is a protocol-defined time marker associated with blocks or transactions, used for ordering and time-based logic.",
  whyCare: "Timestamps affect randomness seeds, time-based contracts, and execution assumptions.",
  whatWrong: "Assuming timestamps are perfectly precise or can be manipulated may introduce security or logic flaws in contracts."
},
{
  id: 164,
  term: 'TimestampMillis',
  definition: "TimestampMillis is a time representation expressed in milliseconds since the Unix epoch. It is commonly used internally by the protocol for precise timing, scheduling, and duration measurements.",
  whyCare: "Millisecond accuracy matters for execution ordering, gas-time calculations, and performance guarantees under Supernova. Many protocol mechanisms (like gas timing and execution bounds) rely on millisecond-level accuracy.",
  whatWrong: "Confusing milliseconds with seconds leads to logic errors that are off by ×1000 timeouts firing too early or too late, incorrect reward calculations, or invalid assumptions about execution duration."
},
{
  id: 165,
  term: 'TimestampSeconds',
  definition: "TimestampSeconds represents time in whole seconds since the Unix epoch, offering a lower alternative to millisecond timestamps.",
  whyCare: "Seconds-level timestamps are often sufficient for consensus ordering and human-facing data, while reducing storage and computation overhead.",
  whatWrong: "Using second-based timestamps where millisecond accuracy is required can cause confusion, especially under high-throughput or sub-second finality conditions."
},
{
  id: 166,
  term: 'TPS (Transactions Per Second)',
  definition: "TPS is a throughput(fast & reliable) metric indicating how many transactions the network can process per second under given conditions.",
  whyCare: "TPS is a capacity indicator, not a guarantee. Supernova improves TPS by decoupling selection from execution and optimizing mempool behavior.",
  whatWrong: "Optimizing solely for TPS ignores execution time, finality, and reliability. High TPS with frequent failed executions is worse than lower, stable throughput."
},
{
  id: 167,
  term: 'Transaction',
  definition: "A transaction is a signed, atomic instruction submitted to the network that triggers state transitions such as value transfers, contract calls, or protocol actions.",
  whyCare: "Transactions are the unit of selection and execution. Supernova's correctness depends on deterministic transaction ordering, nonce handling, and execution results.",
  whatWrong: "Assuming transactions are immediately executed upon submission leads to incorrect UX and logic. Selection, proposal, execution, and finality are distinct phases."
},
{
  id: 168,
  term: 'Transaction Finality',
  definition: "Transaction finality is the point at which a transaction is irreversibly committed to the blockchain and cannot be reverted.",
  whyCare: "Finality defines truth. Only finalized transactions should be treated as permanent by wallets, dApps, and off-chain systems.",
  whatWrong: "Treating proposed or executed-but-not-final transactions as final can cause double-spend assumptions, UI inconsistencies, or incorrect accounting."
},
{
  id: 169,
  term: 'Transaction Pool',
  definition: "The Transaction Pool (Txpool) is the in-memory structure that stores pending, unconfirmed transactions before they are selected for proposal.",
  whyCare: "Selection logic, fairness, throughput, and correctness all depend on a healthy Txpool. Supernova adds structure and tracking to avoid re-selection conflicts.",
  whatWrong: "Poor Txpool hygiene (stale txs, missing notifications, incorrect pruning) leads to wasted block space or execution failures."
},
{
  id: 170,
  term: 'Transaction Sharding',
  definition: "Transaction sharding distributes transactions across shards based on sender, receiver, or protocol rules to enable parallel processing.",
  whyCare: "It's a core scalability mechanism. Without transaction sharding, throughput would bottleneck on a single execution path.",
  whatWrong: "Cross-shard transactions introduce latency and complexity. Assuming all transactions execute independently can break consistency guarantees."
},
{
  id: 171,
  term: 'Txpool',
  definition: "Txpool is the protocol component responsible for managing pending transactions, including ordering, filtering, and feeding Selection.",
  whyCare: "In Supernova, Txpool is no longer passive it cooperates with Selection Tracker and virtual state derivation to ensure correctness.",
  whatWrong: "If Txpool state diverges across validators, selection becomes non-deterministic, leading to invalid or rejected proposals."
}
],
'U': [
{
  id: 172,
  term: 'Utilization',
  definition: "Utilization measures how much of the network's capacity (gas, block time, bandwidth) is actively being used.",
  whyCare: "High utilization signals efficiency but sustained saturation can trigger gas down-adjustments or execution delays.",
  whatWrong: "Chasing 100% utilization ignores safety margins. The protocol intentionally leaves headroom to preserve determinism and finality guarantees."
}
],
'V': [
{
  id: 173,
  term: 'Validator',
  definition: "A validator is a node that participates in consensus by proposing blocks, selecting transactions, executing state transitions, and voting on outcomes.",
  whyCare: "Validators are the backbone of Supernova. Their correctness, synchronization, and mempool integrity directly affect network safety and performance.",
  whatWrong: "Misconfigured or partially synced validators can propose invalid blocks, miss execution results, or poison Selection state."
},
{
  id: 174,
  term: 'Validator State Root Hash',
  definition: "The Validator State Root Hash is a cryptographic hash summarizing the full validator-related state at a given point in time stakes, delegation data, validator metadata, and related bookkeeping. It acts as a compact commitment to \"this is the exact validator state everyone agrees on.\"",
  whyCare: "Consensus doesn't just rely on transactions; it relies on validators agreeing on who is allowed to participate and under what conditions. If validator state diverges, consensus safety collapses. This hash is the anchor that ensures all nodes reason about the same validator set.",
  whatWrong: "If a node computes or references an outdated validator state root, it may accept blocks that others reject or reject blocks that are actually valid. This leads to desyncs, missed rewards, or temporary forks."
},
{
  id: 175,
  term: 'Validation',
  definition: "Validation is the process of verifying that a transaction or block follows protocol rules correct signatures, proper nonce usage, valid gas limits, correct execution results, and adherence to consensus constraints.",
  whyCare: "Validation is the gatekeeper between \"submitted\" and \"accepted.\" Under Supernova, validation happens at multiple stages: before selection, after proposal, and after execution.",
  whatWrong: "Assuming validation is a single step is dangerous. A transaction can be valid syntactically but still fail execution. Treating early validation as final leads to false assumptions about success."
},
{
  id: 176,
  term: 'Virtual State',
  definition: "Virtual State is a temporary, simulated view of account and contract state derived from pending transactions not yet committed to the blockchain.",
  whyCare: "Supernova depends on Virtual State to safely select transactions without executing them immediately. It allows validators to reason about \"what the state would be if these txs execute.\"",
  whatWrong: "If Virtual State diverges across validators (due to missing breadcrumbs or stale data), Selection becomes non-deterministic. That's how you get execution conflicts or wasted proposals."
},
{
  id: 177,
  term: 'VM (Virtual Machine)',
  definition: "The Virtual Machine (VM) is a secure, isolated environment where smart contracts are executed. It acts like a controlled sandbox that runs contract code the same way on every validator, making sure results are predictable, resource usage is limited, and no contract can interfere with the rest of the network.",
  whyCare: "Every state transition passes through the VM. Performance, determinism, and security of the VM directly shape network throughput and reliability.",
  whatWrong: "Assuming VM execution is \"just code running\" ignores gas metering, execution limits, and cross-shard constraints. Poor assumptions here lead to failed transactions or incorrect gas expectations."
},
{
  id: 178,
  term: 'Vote',
  definition: "A vote is a validator's cryptographic signal approving (or rejecting) a proposed block or execution result as correct.",
  whyCare: "Votes are how the network converges on truth. Without sufficient votes, nothing becomes final even if execution succeeded.",
  whatWrong: "Confusing execution success with consensus approval leads to premature assumptions of finality. Execution ≠ acceptance until votes reach quorum."
}
],
'W': [
{
  id: 179,
  term: 'WASM (WebAssembly)',
  definition: "WASM is a portable bytecode format used to compile and run smart contracts efficiently and deterministically across nodes.",
  whyCare: "WASM enables near-native performance while keeping execution sandboxed. It's the reason MultiversX contracts can be fast and predictable.",
  whatWrong: "Assuming WASM behaves like a general-purpose runtime leads to surprises like no syscalls, strict determinism, and gas-aware execution only."
},
{
  id: 180,
  term: 'Wasmer',
  definition: "Wasmer is the WebAssembly runtime (the engine that actually runs smart contract code) used by MultiversX to execute WASM smart contracts inside the VM.",
  whyCare: "Runtime choice affects execution speed, determinism, and resource usage. Wasmer is optimized to balance performance with strict execution guarantees.",
  whatWrong: "Runtime mismatches or configuration drift across validators can cause execution inconsistencies fatal in a consensus system."
}
]
};

// ============================================
//  DON'T EDIT BELOW THIS LINE
// ============================================

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLetter, setSelectedLetter] = useState('ALL');

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  
  // Featured terms for homepage
  const featuredTerms = [
    { name: 'Supernova', icon: Zap, desc: "MultiversX's major protocol upgrade achieving sub-second finality by decoupling execution from consensus" },
    { name: 'Gas', icon: Fuel, desc: 'The unit measuring computational work on MultiversX - every action costs gas to prevent spam' },
    { name: 'Adaptive State Sharding', icon: Layers, desc: "MultiversX's unique network partitioning that splits blockchain state across parallel shards" },
    { name: 'Cross-shard Transaction', icon: Network, desc: 'Transactions that start in one shard but affect state in another' },
    { name: 'Battle of Nodes', icon: Zap, desc: 'Community-wide competitive stress testing event for the Supernova upgrade' },
    { name: 'Finality', icon: Clock, desc: 'The point at which a transaction becomes irreversible and permanent on-chain' }
  ];

  // Flatten all dictionary entries
  const allEntries = useMemo(() => {
    return Object.values(dictionaryData).flat();
  }, []);

  // Filter entries based on search and selected letter
  const filteredEntries = useMemo(() => {
    let entries = allEntries;
    
    if (selectedLetter !== 'ALL') {
      entries = dictionaryData[selectedLetter] || [];
    }
    
    if (searchQuery) {
      entries = entries.filter(entry => 
        entry.term.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    return entries;
  }, [searchQuery, selectedLetter, allEntries]);

  const HomePage = () => (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-6">
            <Book className="w-12 h-12 text-cyan-400" />
            <h1 className="text-5xl font-bold text-white">MultiversX Dictionary</h1>
          </div>
          <p className="text-2xl text-gray-300 mb-8">
            A Dictionary for Builders Navigating the MultiversX Ecosystem
          </p>
          <button 
            onClick={() => setCurrentPage('dictionary')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors flex items-center gap-2 mx-auto"
          >
            Explore the Dictionary <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Featured Terms */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white text-center mb-8">Featured Terms</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredTerms.map((term, idx) => (
              <div 
                key={idx}
                onClick={() => {
                  setSearchQuery(term.name);
                  setCurrentPage('dictionary');
                }}
                className="bg-gray-800 hover:bg-gray-750 border border-cyan-400/20 rounded-lg p-6 cursor-pointer transition-all hover:border-cyan-400/50"
              >
                <term.icon className="w-8 h-8 text-cyan-400 mb-3" />
                <h3 className="text-xl font-semibold text-white mb-2">{term.name}</h3>
                <p className="text-gray-400 text-sm">{term.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="bg-gray-800/50 border border-cyan-400/20 rounded-lg p-8 text-center">
          <p className="text-gray-300 text-lg mb-2">
            <span className="text-4xl font-bold text-cyan-400">180</span> comprehensive entries and counting...
          </p>
          <p className="text-gray-400">
            From Adaptive State Sharding to Wasmer everything you need to understand MultiversX and Supernova
          </p>
        </div>
      </div>
    </div>
  );

  const DictionaryPage = () => {
  // Get letters that have entries
  const availableLetters = Object.keys(dictionaryData).sort();
  
  // Group entries by letter for display
  const groupedEntries = useMemo(() => {
    if (searchQuery) {
      // If searching, show filtered results without grouping
      return null;
    }
    
    if (selectedLetter === 'ALL') {
      // Group all entries by letter
      return availableLetters.map(letter => ({
        letter,
        entries: dictionaryData[letter]
      }));
    } else {
      // Show only selected letter
      return [{
        letter: selectedLetter,
        entries: dictionaryData[selectedLetter] || []
      }];
    }
  }, [availableLetters]);

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search terms..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400"
            />
          </div>
        </div>

        {/* A-Z Navigation */}
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              setSelectedLetter('ALL');
              setSearchQuery('');
            }}
            className={`px-3 py-1 rounded ${selectedLetter === 'ALL' ? 'bg-cyan-400 text-gray-900' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}
          >
            ALL
          </button>
          {alphabet.map(letter => {
            const hasEntries = dictionaryData[letter] && dictionaryData[letter].length > 0;
            return (
              <button
                key={letter}
                onClick={() => {
                  setSelectedLetter(letter);
                  setSearchQuery('');
                  // Scroll to letter section
                  const element = document.getElementById(`letter-${letter}`);
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                disabled={!hasEntries}
                className={`px-3 py-1 rounded ${
                  selectedLetter === letter 
                    ? 'bg-cyan-400 text-gray-900' 
                    : hasEntries 
                      ? 'bg-gray-800 text-gray-400 hover:bg-gray-700 cursor-pointer'
                      : 'bg-gray-800 text-gray-600 cursor-not-allowed opacity-50'
                }`}
              >
                {letter}
              </button>
            );
          })}
        </div>

        {/* Dictionary Entries */}
        <div className="space-y-12">
          {searchQuery ? (
            // Search results view
            filteredEntries.length === 0 ? (
              <div className="text-center py-12 text-gray-400">
                No terms found. Try a different search or letter.
              </div>
            ) : (
              <div className="space-y-6">
                {filteredEntries.map(entry => (
                  <div key={entry.id} className="bg-gray-800 border border-gray-700 rounded-lg p-6">
                    <h2 className="text-2xl font-bold text-cyan-400 mb-4">{entry.term}</h2>
                    
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-lg font-semibold text-white mb-2">The definition</h3>
                        <p className="text-gray-300 leading-relaxed">{entry.definition}</p>
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-semibold text-white mb-2">Why you should care</h3>
                        <p className="text-gray-300 leading-relaxed">{entry.whyCare}</p>
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-semibold text-white mb-2">What goes wrong if misused</h3>
                        <p className="text-gray-300 leading-relaxed">{entry.whatWrong}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : (
            // Alphabetical grouped view
            groupedEntries && groupedEntries.map(({ letter, entries }) => (
              entries.length > 0 && (
                <div key={letter} id={`letter-${letter}`} className="scroll-mt-8">
                  {/* Letter Header */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg">
                      <span className="text-3xl font-bold text-white">{letter}</span>
                    </div>
                    <div className="flex-1 h-px bg-gradient-to-r from-cyan-500/50 to-transparent"></div>
                  </div>

                  {/* Entries for this letter */}
                  <div className="space-y-6">
                    {entries.map(entry => (
                      <div key={entry.id} className="bg-gray-800 border border-gray-700 rounded-lg p-6">
                        <h2 className="text-2xl font-bold text-cyan-400 mb-4">{entry.term}</h2>
                        
                        <div className="space-y-4">
                          <div>
                            <h3 className="text-lg font-semibold text-white mb-2">The definition</h3>
                            <p className="text-gray-300 leading-relaxed">{entry.definition}</p>
                          </div>
                          
                          <div>
                            <h3 className="text-lg font-semibold text-white mb-2">Why you should care</h3>
                            <p className="text-gray-300 leading-relaxed">{entry.whyCare}</p>
                          </div>
                          
                          <div>
                            <h3 className="text-lg font-semibold text-white mb-2">What goes wrong if misused</h3>
                            <p className="text-gray-300 leading-relaxed">{entry.whatWrong}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            ))
          )}
        </div>

        {/* Note about adding more entries */}
        <div className="mt-12 bg-blue-900/30 border border-blue-400/30 rounded-lg p-6 text-center">
          <p className="text-blue-200">
            📚 <strong>Note:</strong> Happy reading!
          </p>
        </div>
      </div>
    </div>
  );
};

  const CreatorPage = () => (
    <div className="min-h-screen bg-gray-900">
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-8">
          {/* Profile Section */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-32 h-32 bg-gradient-to-br from-blue-600 to-cyan-400 rounded-full flex items-center justify-center mb-4">
              <span className="text-4xl font-bold text-white">CE</span>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">CreativElla</h1>
            <div className="flex gap-4 mb-6">
              <a 
                href="https://x.com/CreativElla" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                <Twitter className="w-5 h-5" />
                <span>@CreativElla</span>
              </a>
              <a 
                href="https://github.com/creativElla" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                <Github className="w-5 h-5" />
                <span>creativElla</span>
              </a>
            </div>
          </div>

          {/* Bio */}
          <div className="prose prose-invert max-w-none">
            <p className="text-gray-300 leading-relaxed mb-4">
              Hey there! I'm CreativElla, a technical writer who fell down the MultiversX rabbit hole and decided to document the journey. This dictionary started as my personal notes while learning Supernova, the MultiversX ecosystem in general and honestly? I got tired of Googling the same terms over and over.
            </p>
            <p className="text-gray-300 leading-relaxed mb-4">
              So I built this, one word at a time, for me, for you, for anyone trying to make sense of it all. I hope it makes your navigation in the MultiversX ecosystem a little easier. Let's learn together!
            </p>
          </div>

          {/* Message Section */}
          <div className="mt-8 pt-8 border-t border-gray-700">
            <h2 className="text-xl font-semibold text-white mb-4">A Note from the Creator</h2>
            <p className="text-gray-300 leading-relaxed">
              Building this dictionary has been an incredible learning experience. Every term represents hours of research, reading through MIP-27,technical docs, and trying to make complex terms easily accessible without losing the accuracy of it all.
            </p>
            <p className="text-gray-300 leading-relaxed mt-4">
              Special thanks to Andrei Marinica for the technical guidance on timestamp handling during the Supernova migration, your clarification made an outstanding difference.
            </p>
            <p className="text-gray-300 leading-relaxed mt-4">
              If you find errors or have suggestions, reach out on X. This is a living document, and I'm always learning.
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Navigation */}
      <nav className="bg-gray-800 border-b border-gray-700 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentPage('home')}>
            <Book className="w-6 h-6 text-cyan-400" />
            <span className="text-xl font-bold text-white">MultiversX Dictionary</span>
          </div>
          <div className="flex gap-6">
            <button 
              onClick={() => setCurrentPage('home')}
              className={`text-gray-300 hover:text-white transition-colors ${currentPage === 'home' ? 'text-cyan-400' : ''}`}
            >
              Home
            </button>
            <button 
              onClick={() => setCurrentPage('dictionary')}
              className={`text-gray-300 hover:text-white transition-colors ${currentPage === 'dictionary' ? 'text-cyan-400' : ''}`}
            >
              Dictionary
            </button>
            <button 
              onClick={() => setCurrentPage('creator')}
              className={`text-gray-300 hover:text-white transition-colors ${currentPage === 'creator' ? 'text-cyan-400' : ''}`}
            >
              About
            </button>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'dictionary' && <DictionaryPage />}
      {currentPage === 'creator' && <CreatorPage />}

      {/* Footer */}
      <footer className="bg-gray-800 border-t border-gray-700 py-6">
        <div className="container mx-auto px-4 text-center text-gray-400">
          <p>Built with love for the MultiversX community by CreativElla</p>
        </div>
      </footer>
    </div>
  );
};

export default App;