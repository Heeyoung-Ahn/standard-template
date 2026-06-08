# Risk Modes

Risk modes determine which gates are mandatory.

| Mode | Use when | Required gates |
|---|---|---|
| simple | Small reversible text/code edits | route + verify |
| standard | Normal feature, fix, refactor | packet + plan + review + verify + compound |
| guarded | Auth, data, secrets, production, migration, destructive operations | standard + security review + command guard |
| regulated | Audit/compliance-sensitive work | guarded + evidence retention + decision log |

## Activation rule

Default to the lowest safe mode. Escalate when user data, credentials, deployment, database mutations, payments, or irreversible operations are involved.
