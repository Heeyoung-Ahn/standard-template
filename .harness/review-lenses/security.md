# Review Lens: Security

Use for guarded or regulated work, auth/data/secrets/deployment changes, and destructive commands.

| Check | Pass condition |
|---|---|
| Secrets | No credentials are exposed or committed. |
| Injection | Shell/prompt/user input injection surfaces are considered. |
| Authorization | Permission boundary is explicit. |
| Data loss | Destructive or migration path is reviewed. |
| Supply chain | Dependency changes are inventoried. |
