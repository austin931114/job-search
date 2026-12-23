// Quiz questions, primary topic Azure cloud operations. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "ops-01",
    "t": "ops",
    "topics": [
      "ops"
    ],
    "roles": [
      "data-ai"
    ],
    "imp": {
      "data-ai": "less"
    },
    "q": "You hold the Contributor role on resource group rg-data. A teammate needs to read blobs in a storage account in that group. When you try to add a role assignment for the teammate, the request fails with an authorization error. What is the cause, and what is the fix?",
    "o": [
      "The storage account firewall blocks your request. Add your client IP address to the firewall.",
      "Contributor can manage all resources but cannot assign roles. Ask for Owner, User Access Administrator, or Role Based Access Control Administrator.",
      "Roles can be assigned only at subscription scope. Ask a subscription admin to assign the role there.",
      "Contributor cannot view storage accounts. Ask for Reader on the storage account first."
    ],
    "a": [
      1
    ],
    "e": "Contributor grants full access to manage all resources, but it cannot assign roles in Azure RBAC. Owner, User Access Administrator, and Role Based Access Control Administrator can assign roles. Role Based Access Control Administrator is the narrower choice: it manages access but cannot manage access in other ways, such as Azure Policy.",
    "w": [
      "Creating a role assignment is a management request to Azure Resource Manager, not a data request through the storage firewall.",
      "",
      "Roles can be assigned at four scopes: management group, subscription, resource group, or resource.",
      "Contributor already has full access to manage all resources; the missing right is assigning roles."
    ],
    "s": "https://learn.microsoft.com/en-us/azure/role-based-access-control/rbac-and-directory-admin-roles",
    "from": [
      "data-ai-prep:ops-01"
    ]
  },
  {
    "id": "ops-02",
    "t": "ops",
    "topics": [
      "ops"
    ],
    "roles": [
      "data-ai"
    ],
    "imp": {
      "data-ai": "less"
    },
    "q": "You are Owner on subscription sub-analytics. A Bicep deployment of a storage account to West Europe fails. The error names a policy assignment of the built-in definition Allowed Locations, assigned at the parent management group, that allows only East US and East US 2. What resolves it?",
    "o": [
      "Get the Owner role at the management group so your permissions override the policy.",
      "Assign a second Allowed Locations policy on the subscription that also allows West Europe.",
      "Run the deployment as a Contributor instead of an Owner.",
      "Deploy to an allowed region, or have the policy owner exclude your scope or change the denying assignment."
    ],
    "a": [
      3
    ],
    "e": "Azure Policy checks what resources look like; Azure RBAC checks who can act. Even if a user has access to perform an action, Azure Policy still blocks a create or update that results in a non-compliant resource. Azure Policy is an explicit deny system, so the only way to allow a denied resource is to change the denying assignment, for example by excluding a subscope.",
    "w": [
      "More RBAC rights do not help; Policy blocks the non-compliant resource no matter who has permission.",
      "A more permissive assignment lower in the hierarchy does not cancel the denying assignment above it.",
      "The role is not the problem; the resource is non-compliant whoever deploys it.",
      ""
    ],
    "s": "https://learn.microsoft.com/en-us/azure/governance/policy/overview",
    "from": [
      "data-ai-prep:ops-02"
    ]
  },
  {
    "id": "ops-03",
    "t": "ops",
    "topics": [
      "ops"
    ],
    "roles": [
      "data-ai"
    ],
    "imp": {
      "data-ai": "less"
    },
    "q": "A nightly ingestion workload runs on several virtual machines that are replaced often. The code reads a storage account key from a config file, and a manual key rotation last month broke the job. You want no stored credentials and permissions that stay the same when machines are replaced. What do you choose?",
    "o": [
      "A user-assigned managed identity attached to the machines, granted an Azure RBAC data role on the storage account.",
      "A system-assigned managed identity, because it is deleted with its resource and leaves nothing to clean up.",
      "A service principal with a client secret stored in Azure Key Vault.",
      "Keep the account key, but move it from the config file into Azure Key Vault."
    ],
    "a": [
      0
    ],
    "e": "Managed identities let code get Microsoft Entra tokens without any credential that you manage or can even see. A system-assigned identity shares the life cycle of one resource and cannot be shared. A user-assigned identity is a standalone resource that many resources can share, and Microsoft lists workloads where resources are recycled often but permissions should stay consistent as its use case.",
    "w": [
      "",
      "That shared life cycle is the problem here: each replaced machine would get a new identity that needs new grants.",
      "A client secret is still a credential to store and rotate, which the requirement rules out.",
      "The account key is still a secret the code must handle and rotate."
    ],
    "s": "https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/overview",
    "from": [
      "data-ai-prep:ops-03"
    ]
  },
  {
    "id": "ops-04",
    "t": "ops",
    "topics": [
      "ops"
    ],
    "roles": [
      "data-ai"
    ],
    "imp": {
      "data-ai": "less"
    },
    "q": "Clients in the app subnet 10.0.1.0/24 cannot open new connections to SQL Server on port 1433 in the database subnet. The database subnet has the network security group shown. What is the cause?",
    "x": "NSG nsg-sql, inbound rules, applied to the database subnet\nPriority  Name              Source          Port  Action\n150       DenySqlAll        Any             1433  Deny\n200       AllowSqlFromApp   10.0.1.0/24     1433  Allow\n65000     AllowVNetInBound  VirtualNetwork  Any   Allow\n65500     DenyAllInBound    Any             Any   Deny",
    "o": [
      "DenyAllInBound at 65500 overrides every custom allow rule.",
      "The NSG also needs an outbound rule so the server can reply to the app.",
      "Rule 150 matches first and processing stops, so rule 200 is never reached. Give the allow rule a number below 150.",
      "AllowVNetInBound at 65000 allows the traffic, so the problem must be outside the NSG."
    ],
    "a": [
      2
    ],
    "e": "NSG rules have a priority from 100 to 4096 and are processed lowest number first. Once traffic matches a rule, processing stops. The default rules use 65000 to 65500, so custom rules are always processed before them. To allow one source and deny everyone else, the allow rule needs the smaller number.",
    "w": [
      "Default rules have the lowest priority (highest number), so custom rules are processed first.",
      "NSGs are stateful: if inbound traffic is allowed, the response does not need an outbound rule.",
      "",
      "Rule 150 already matched and denied the traffic, so rule 65000 is never evaluated."
    ],
    "s": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview",
    "from": [
      "data-ai-prep:ops-04"
    ]
  },
  {
    "id": "ops-05",
    "t": "ops",
    "topics": [
      "ops"
    ],
    "roles": [
      "data-ai"
    ],
    "imp": {
      "data-ai": "less"
    },
    "q": "A Python job on a VM in subnet snet-batch gets HTTP 403 when it reads blobs from storage account stlakeprod. The VM's managed identity already has Storage Blob Data Reader on the account. What fixes it?",
    "x": "Storage account stlakeprod, Networking\nPublic network access: Enabled from selected virtual networks and IP addresses\nVirtual network rules: vnet-data/snet-etl\nIP network rules:      203.0.113.10 (office)",
    "o": [
      "Generate a SAS token for the job and use it instead of the managed identity.",
      "Add a virtual network rule for snet-batch, with the Microsoft.Storage service endpoint enabled on that subnet.",
      "Add an outbound NSG rule on snet-batch that allows port 443 to the storage account.",
      "Grant the identity Storage Blob Data Owner instead of Storage Blob Data Reader."
    ],
    "a": [
      1
    ],
    "e": "Once network rules are configured, only traffic from explicitly allowed sources can reach the storage account's public endpoint, and requests from a subnet that has no rule receive a 403 error. A virtual network rule also needs a service endpoint enabled on that subnet; the portal creates it when you add the rule. Network rules and authorization are separate checks, and a request must pass both.",
    "w": [
      "A SAS token limits what its holder can do, but it does not grant access beyond the configured network rules.",
      "",
      "A 403 is a reply from the storage service, so the request reached it; the storage firewall rejected it.",
      "The read role is already enough; a stronger role does not let traffic past the network rules."
    ],
    "s": "https://learn.microsoft.com/en-us/azure/storage/common/storage-network-security",
    "from": [
      "data-ai-prep:ops-05"
    ]
  },
  {
    "id": "ops-06",
    "t": "ops",
    "topics": [
      "ops"
    ],
    "roles": [
      "data-ai"
    ],
    "imp": {
      "data-ai": "less"
    },
    "q": "A customer requires that on-premises analysts reach a storage account through their site-to-site VPN using a private IP address. Security also wants the account's public endpoint closed. What do you deploy?",
    "o": [
      "A private endpoint for the blob subresource, DNS that resolves the account name to the endpoint's private IP, and the public endpoint restricted.",
      "A Microsoft.Storage service endpoint on the VPN gateway subnet.",
      "An IP network rule on the storage account that allows the on-premises public NAT addresses.",
      "An NSG outbound rule that uses the Storage service tag."
    ],
    "a": [
      0
    ],
    "e": "A private endpoint is a network interface with a private IP address from your virtual network that connects to the service through Azure Private Link. It is reachable from peered networks and from on-premises networks over VPN or ExpressRoute. DNS for the account name must resolve to that private IP. A private endpoint does not necessarily restrict public access, so you close the public endpoint separately.",
    "w": [
      "",
      "Service endpoints work for traffic from Azure subnets only and do not give the account a private IP address.",
      "That still sends traffic to the public endpoint, which the requirement forbids.",
      "A service tag only filters traffic by address prefixes; it does not give the account a private IP address."
    ],
    "s": "https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-overview",
    "from": [
      "data-ai-prep:ops-06"
    ]
  },
  {
    "id": "ops-07",
    "t": "ops",
    "topics": [
      "ops"
    ],
    "roles": [
      "data-ai"
    ],
    "imp": {
      "data-ai": "less"
    },
    "q": "Security wants an alert whenever someone without permission tries to delete key vault kv-prod. You create an activity log alert on the key vault delete operation. A test user with only Reader tries the delete and gets an authorization error. Two hours later the Alerts page shows no fired alert. Why?",
    "o": [
      "Activity log entries take up to 24 hours to arrive, so the alert has not been evaluated yet.",
      "Deleting a key vault is a data plane operation, so it appears only in the vault's resource logs.",
      "The activity log skips read operations, and a Reader's request counts as a read.",
      "Requests that Azure Resource Manager rejects at authorization create no activity log entry, so the alert has nothing to fire on."
    ],
    "a": [
      3
    ],
    "e": "The activity log records control plane operations such as create, update, and delete. It is not an authentication or authorization audit log. Requests that Azure Resource Manager rejects during authentication or authorization, before the operation starts, create no entry, so they do not appear in the log, do not trigger activity log alerts, and are not exported by diagnostic settings.",
    "w": [
      "Entries are usually available within 3 to 20 minutes, so two hours is long enough.",
      "Deleting a resource is a management (control plane) operation; reading a secret is the data plane example.",
      "The request was a delete attempt, not a read; it is missing because it was rejected before the operation started.",
      ""
    ],
    "s": "https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/activity-log",
    "from": [
      "data-ai-prep:ops-07"
    ]
  },
  {
    "id": "ops-08",
    "t": "ops",
    "topics": [
      "ops"
    ],
    "roles": [
      "data-ai"
    ],
    "imp": {
      "data-ai": "less"
    },
    "q": "At 02:10 the on-call engineer gets a report that VM vm-etl-02 is unreachable. Service Health shows no active issue in the region. Resource Health for the VM shows Unavailable and says the cause is a non-platform event. What is the most likely explanation?",
    "o": [
      "An Azure outage is affecting the region, and Service Health has not updated yet.",
      "The VM is Degraded but still usable, so the report can wait until morning.",
      "A user action, such as stopping the VM, made it unavailable. Find who stopped it and start it again.",
      "Resource Health has had no data for more than 10 minutes, which is common when VMs are deallocated."
    ],
    "a": [
      2
    ],
    "e": "Service Health is a personalized view of the Azure services and regions you use. Resource Health reports the health of one resource as Available, Unavailable, Unknown, or Degraded. Unavailable with a platform event means Azure infrastructure, such as planned maintenance or an unplanned host reboot. Unavailable with a non-platform event means a user action, such as stopping a VM.",
    "w": [
      "An Azure problem would be reported as a platform event, not a non-platform event.",
      "Degraded means a loss of performance while still available; this VM is Unavailable.",
      "",
      "That describes the Unknown status, not Unavailable."
    ],
    "s": "https://learn.microsoft.com/en-us/azure/service-health/resource-health-overview",
    "from": [
      "data-ai-prep:ops-08"
    ]
  },
  {
    "id": "ops-09",
    "t": "ops",
    "topics": [
      "ops"
    ],
    "roles": [
      "data-ai"
    ],
    "imp": {
      "data-ai": "less"
    },
    "q": "A dev subscription has a monthly budget of $2,000 with one alert at 100% of actual cost, sent by email. A forgotten GPU cluster drove spending to $3,400 before anyone acted. The team believed Azure would stop resources at the budget. What do you tell them and change?",
    "o": [
      "Budgets only notify and never stop resources. Add lower and forecasted thresholds, and an action group to run automation.",
      "Budgets stop resources only at resource group scope, so move the budget to the resource group.",
      "Budget alerts are real time, so the email must have gone to a junk folder.",
      "Raise the threshold to 120% so the alert fires only on real overspend."
    ],
    "a": [
      0
    ],
    "e": "A budget sends notifications when a threshold is exceeded, but resources are not affected and consumption is not stopped. Cost data typically arrives within 8 to 24 hours (up to 72 hours on pay-as-you-go accounts, checked 2026-12-23) and budgets are evaluated every 24 hours, so alerts lag spending. Forecasted alerts warn when spending is likely to exceed the budget, and at subscription and resource group scope a budget can call an action group that runs automation.",
    "w": [
      "",
      "A budget at any scope leaves resources running; budgets do not stop consumption.",
      "Budget evaluation is not real time: cost data usually arrives within 8 to 24 hours (up to 72 on pay-as-you-go) and budgets are checked every 24 hours.",
      "A higher threshold alerts later, and the goal is to catch spending earlier."
    ],
    "s": "https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-acm-create-budgets",
    "from": [
      "data-ai-prep:ops-09"
    ]
  },
  {
    "id": "ops-10",
    "t": "ops",
    "topics": [
      "ops"
    ],
    "roles": [
      "data-ai"
    ],
    "imp": {
      "data-ai": "less"
    },
    "q": "Ten minutes after your team deploys a new version of an ingestion API, the error rate jumps from 0.5% to 18% and customers report failures. The on-call engineer wants to prove the root cause in the logs before acting. Following the Azure Well-Architected incident guidance, what should happen first?",
    "o": [
      "Keep investigating until the root cause is proven, so the fix is right the first time.",
      "Treat the deployment as the likely cause and roll back or fall back to the last-known-good version now.",
      "Hold a post-incident review now to decide who is responsible for the bad release.",
      "Lower the alert threshold so the next spike pages the team sooner."
    ],
    "a": [
      1
    ],
    "e": "When user impact starts at about the same time as a deployment, the guidance is to assume the change is the likely cause and roll it back immediately instead of investigating first. Time spent choosing a mitigation counts toward mean time to recovery (MTTR). Mitigations include rollback, fallback, bypassing a feature with a flag, and a hot fix. Root cause analysis and a blameless retrospective come after service is restored.",
    "w": [
      "A long investigation first adds to time to recovery; mitigate, then do root cause analysis.",
      "",
      "The retrospective happens after the incident and is blameless; it looks for improvements, not someone to blame.",
      "Alert tuning is a follow-up improvement, not the action during an active outage."
    ],
    "s": "https://learn.microsoft.com/en-us/azure/well-architected/design-guides/incident-management",
    "from": [
      "data-ai-prep:ops-10"
    ]
  }
]);
