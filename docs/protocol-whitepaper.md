# Protocol Whitepaper v-1

Alexander Vawter || Zachary Lubick

For centuries, science has been shaped not only by the questions we ask, but by the tools with which we record, and pursue them. The clay tablet, the lab notebook, the journal, the peer-reviewed gate, have all served their purpose, and will continue to do so, yet a new generation of infrastructure begs to exist.

Currently, the outputs of science, such as the objects we create and the actions we take, float through highly abstract, siloed systems stripped of context, ownership, or traceability. The Heterodox Protocol is our attempt to build a new substrate that is sufficiently expressive, verifiable, and acceptable to novel scientific activity. What we now wish to offer is a framework through which scientific activity can be accurately captured, traced and attributed - a ledger of what happened, who did it, and how it might connect to what comes next.

To reform science, we must first remember it.

The Heterodox Protocol: A Decentralized, GroundTruth Infrastructure for Scientific Expression, Provenance, and Ownership

## I. Executive Summary

- Heterodox Protocol is a decentralized, modular infrastructure for science.
- Designed to support individual creators, curators, and labs whether open-ended or commercially oriented.
- Enables granular tracking of scientific outputs, provenance, licensing, and reputation.
- Tracks both objects (files, data, content) and activities (actions taken on or between those objects).

## II. Motivation and Context

- Current science infrastructure is centralized, institution-bound, and lacking traceability.
- Pre-existing frameworks operate at higher levels of abstraction, which may serve one purpose or another, but ultimately do not enable meaningful ground-truth attribution of scientific work.
- There is no portable, open, identity-rich substrate for logging, sharing, and tracing scientific work across labs, people, and tools.

Thus, in reference to the above, there are key problems to consider in this context:

- The Reproducibility Crisis: Resulting from lack of truthfulness, or sufficiently granular data, the end-end scientific process is scarcely ever fully communicated, and thus the Heterodox Protocol would facilitate ground-truth process data, and rich context in support of improved experimental documentation + reproducibility.
- Future Scientific AI-Models: Sufficiently capable scientific AI models of the future will require purposeful curation and input and thus rich, novel datasets will be required.
- Meaningful Scientific IP Attribution: There has long been discussion about proper allocation of IP as it relates to scientific work, and discovery, however most conversations merely consider artifacts of the scientific process, rather than the scientific process itself.

## III. Core Principles

1. Individual-first: support bottom-up science, from amateurs to established researchers.
2. Creation-aware: distinguish between creators and curators.
3. Provenance-native: every experiment, fork, edit, or remix is traceable.
4. IP-aware: every object and activity includes explicit license, attribution, and authorship.
5. Interoperable: designed to interface with any prevailing lab setup or higher-level framework.

## IV. Protocol Components

### Definition: Virtual Lab

- A Virtual Lab is the fundamental container unit within the Heterodox Protocol.
- It groups and contextualizes a collection of scientific objects and activities.
- Each lab can be set to an environment of either public-global (default) or private-local, determining access and encryption rules.
- Labs may represent a research project, theme, experiment set, or ongoing collaboration.

### Virtual Lab Model

- JSON schema for each lab:
```json
{
  "lab_id": "string",
  "name": "string", 
  "description": "string", 
  "created_by": "actor_id (wallet_address | user_id | DID)", 
  "categories": ["biology", "physics", "AI", "..."],
  "authenticity_signature": "string | null",
  "environment": "public-global | private-local",
  "created_at": "ISO timestamp"
}
```

- lab_id: Unique identifier for the lab.
- created_by: The user who initiated the lab (wallet address, user ID, or DID).
- categories: Optional list of topical domains or tags.
- environment: Governs encryption/access rules for all associated content and logs.
- authenticity_signature: is an optional field representing a cryptographic signature from a device, wallet, or platform attestation. While not required, its presence may support future trust models or verification systems.
- All objects and activities reference a lab_context which links them to a given lab.

### A. Scientific Object Model

- JSON schema for every object:
```json
{
  "object_id": "string", 
  "content_hash": "string", 
  "created_by": "actor_id (wallet_address | user_id | DID)", 
  "curated_by": "actor_id | null", 
  "origin_type": "upload | external_link | AI_generated | forked", 
  "source_link": "URL", 
  "license": "SPDX string (e.g., CC-BY-4.0)", 
  "lab_context": "lab_id", 
  "timestamp": "ISO timestamp", 
  "authenticity_signature": "string | null", 
  "environment": "public-global | private-local"
}
```

- By default, all objects are assigned to the public-global environment, meaning content is unencrypted and openly accessible. If the object's environment is instead set to private-local, the content is encrypted before storage; only the hash and metadata are recorded publicly.
- curated_by is optional. If the user is also the creator, this field may be null or omitted.

### B. Scientific Activity Model

- Events that describe user interaction with objects or labs:
```json
{
  "activity_id": "string", 
  "performed_by": "actor_id (wallet_address | user_id | DID)", 
  "action": "label | annotate | summarize | fork | verify | donate | log_event", 
  "target_object": "object_id | lab_id | activity_id", 
  "target_type": "object | lab | activity", 
  "value": "open format (string | number | object)", 
  "timestamp": "ISO timestamp", 
  "license": "SPDX or custom URI", 
  "authenticity_signature": "string | null", 
  "environment": "public-global | private-local"
}
```

- target_object refers to the entity acted upon — an object, lab, or even another activity. target_type makes this explicit.
- value is an optional, open-ended payload field used to log anything from CO₂ sensor data to AI-generated summaries or structured donation records.
- license may be set dynamically by the platform or integrator and can reflect the IP policy under which the action is performed.
- Stored similarly to objects, designed to form a causal chain of knowledge generation.
- Donations and other actions are not financial instruments or claims on IP by default. They serve as verifiable contributions and may be mapped to future token systems (e.g. reputation, governance weight, or financial reward structures) — but in v1 they are primarily for proof-of-contribution and transparent attribution only.
- authenticity_signature: is an optional field representing a cryptographic signature from a device, wallet, or platform attestation. While not required, its presence may support future trust models or verification systems.
- Encryption is only applied to activities where environment is set to private-local; public-global activities are fully visible and unencrypted.

### C. Smart Contract Suite (Ethereum-compatible)

- ObjectRegistry.sol: tracks registered objects.
- ActivityLog.sol: logs activity events with associated metadata.
- ProvenanceGraph.sol: links objects and activities in a traceable graph.
- LicenseManager.sol: enforces IP metadata and access policies.
- DonationRouter.sol: allows users to send ETH or stablecoin donations to specific lab addresses, with optional memo and lab identifier.

### D. Activity Authenticity and Verification (WIP)

The Heterodox Protocol assumes activities are submitted truthfully by authenticated actors, but recognizes that trust and verification will vary by use case. Implementers may layer in the following mechanisms:

- Device-signed logs: Events from trusted lab instruments (e.g., microscope, camera, sensor) may include cryptographic signatures or timestamps directly from the hardware.
- Reproducibility-based trust: Activities may gain credibility if they are later reproduced or referenced by others.
- Human or peer verification: Activities can optionally be verified by collaborators or curators.
- Platform-level moderation: Applications may define their own moderation, filtering, or attestation logic.
- App-layer identity: Actors may be associated with wallet addresses, user IDs, or DIDs, and future layers may support delegation or role-based access.

No single mechanism is enforced by the protocol itself, but the infrastructure is designed to support flexible, layered trust models across deployments.

### E. Storage and Data Availability

The protocol separates verifiable metadata (on-chain) from content storage (off-chain) to maximize performance, accessibility, and optional privacy:

- Off-chain storage: All scientific objects (e.g., datasets, images, lab files) are stored off-chain using user-selected backends:
  - Recommended: IPFS, Filecoin, Arweave
  - Optional: Encrypted cloud storage or custom infrastructure
- On-chain hashing: The content hash and metadata are stored on-chain to ensure immutability and traceability.
- Encryption layer:
  - If the lab environment is set to public-global, object data is uploaded as plaintext.
  - If the lab is private-local, the data is encrypted client-side before upload.
- App responsibility: Applications are responsible for content access control, decryption key management, and any eventual transitions (e.g., re-publication of private data).

This separation allows the protocol to be lightweight and adaptable, while still enabling rich, tamper-evident scientific memory.

## V. Use Cases

1. A lab bench is equipped with cameras and computer vision; scientific actions like pipetting or weighing are auto-logged in real time as verifiable activities.
2. A scientist manually logs a breakthrough observation or analog event that couldn't be captured automatically, preserving it as part of the lab's provenance graph.
3. A user curates a collection of external datasets into a thematic virtual lab, becoming a trusted taste-maker and reference point for others.
4. A commercial lab integrates real-time experiment logging through the protocol for traceability and compliance with regulatory standards.
5. An AI assistant generates and logs a scientific hypothesis within a lab, tying authorship to both the user and the model.
6. A supporter donates ETH to a public lab they follow; the donation is recorded as a verifiable activity in the provenance graph.

## VI. Token and Incentive Model (Deferred)

- v1 of the protocol does not require a native token.
- Token may be added in the future for:
  - Reproducibility bounties
  - Curation and reputation incentives
  - IP monetization and access control
  - Ecosystem governance
  - Mapping verifiable activities (such as donations) to transferable or non-transferable tokens (e.g. badges, reputation points, or redeemable credits)
  - Unlocking financial value or influence based on past contributions

## VII. Interoperability with Other Protocols

- Designed for interoperability with existing protocols that may exist at other levels of abstraction.

## In Summary

What we have proposed in this v-1 white paper is an initial framework, and will continue to be expanded upon and improved, particularly with respect to authenticity and verification. Our prosperous future of science will be accelerated by rich data, meaningful attribution, and powerful scientific AI models. But none of this can flourish without a foundational shift in tooling, toward infrastructure that remembers, verifies, and respects the full life of a scientific idea.

Will you join us?
