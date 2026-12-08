# Video42 independent research

As of 2026-12-05 (Asia/Saigon). Conceptual explainer; current official protocol revision 2026-07-28, independently checked. No product/SDK availability promises.

- architecture: [Host; Clients; Servers](https://modelcontextprotocol.io/specification/2026-07-28/architecture). Host coordinates models, policy and context. Its clients each communicate with one server. Servers expose capabilities and can run locally or remotely.

- version: [Revisions; Negotiation](https://modelcontextprotocol.io/docs/2026-07-28/learn/versioning). Current revision is 2026-07-28. Requests carry version and capabilities. Earlier 2025-11-25 initialization semantics must not be assumed current.

- overview: [Overview; Security and Trust](https://modelcontextprotocol.io/specification/2026-07-28). Open interface for applications, context and tools, using JSON-RPC 2.0. Permissions and consent remain implementation responsibilities.

- Tools: [User Interaction Model; Listing Tools; Calling Tools; Security](https://modelcontextprotocol.io/specification/2026-07-28/server/tools). Tool discovery describes names and input schemas; invocation is a client request. Model control is a design pattern, not unlimited authority or a mandatory UI.

- Resources: [User Interaction Model; Reading Resources](https://modelcontextprotocol.io/specification/2026-07-28/server/resources). Servers expose URI-addressed contextual data; applications determine inclusion. Resource reading is distinct from tool invocation.

- Prompts: [User Interaction Model; Getting a Prompt](https://modelcontextprotocol.io/specification/2026-07-28/server/prompts). Server-authored templates are intended for user selection. Retrieval supplies instructions, without guaranteeing execution.

- Transports: [Overview; Messages](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports). JSON-RPC is carried by stdio, Streamable HTTP or custom bindings. Transport location does not determine backend data location.

- Authorization: [Purpose and Scope; Token Audience Binding and Validation](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization). HTTP authorization is optional and OAuth-based. Protected-server tokens require validation and correct audience; MCP tokens do not establish backend service permissions.

- Elicitation: [Capabilities; Elicitation Requests](https://modelcontextprotocol.io/specification/2026-07-28/client/elicitation). Supported clients mediate requests for user information. Current server input requests are embedded in InputRequiredResult; this does not define universal send approval.

- Security: [Token Passthrough; Scope Minimization; Resources and Tools](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices). Audience isolation, minimal scopes and defenses matter. Protocol connectivity alone is not a guarantee of safe or correct output.

Claim-to-scene, exact narration, cue IDs and caption ranges: CLAIM_LEDGER.json. No narration or approved claim changed. No human comprehension study or audio audition claimed.
