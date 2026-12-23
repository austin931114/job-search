// Quiz questions, primary topic Terraform, CloudFormation and CDK. Original practice questions written from the source in s.
// Fields: as in the other question files, plus imp (how important the item is for a role: more, less or skip).
// More of them are in iac.js. These came with the containers and pipelines guide: reading a plan, names, passwords, and Ansible.
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "iacx-01",
    "t": "iac",
    "topics": [
      "iac"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "A pull request changes one tag. For an environment that's a year old, the plan says `43 to add, 0 to change, 0 to destroy`. What happened?",
    "o": [
      "Terraform is looking at an empty or a wrong state",
      "Somebody deleted all 43 resources in the console",
      "The provider was updated and has lost its list of resources",
      "The tag belongs to 43 resources, so all are made again"
    ],
    "a": [
      0
    ],
    "e": "Terraform compares your code with its state. With an empty state, it thinks that nothing exists. The real resources are fine as long as nobody applies this. Check the backend key, the workspace and the folder.",
    "w": [
      "",
      "Possible, but then the users would have told you. Look at the state first.",
      "The list is in the state, and not in the provider.",
      "A new tag is a change. The plan would say 43 to change."
    ],
    "s": "https://developer.hashicorp.com/terraform/cli/commands/workspace/new",
    "from": [
      "devops:iacx-01"
    ]
  },
  {
    "id": "iacx-02",
    "t": "iac",
    "topics": [
      "iac"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "Security wants an existing RDS database encrypted. You set `storage_encrypted = true`, and the plan says `1 to add, 1 to destroy`. What do you do?",
    "o": [
      "Stop, and plan a move with an encrypted copy of a snapshot",
      "Apply it at night. Terraform copies the data to the new one",
      "Apply it with `-target`, so that only the database changes",
      "Add `create_before_destroy`, so that the data is never gone"
    ],
    "a": [
      0
    ],
    "e": "RDS can't encrypt a database that already exists, so Terraform would delete it and create an empty one. Restore a snapshot and choose a KMS key while you do it, then switch over. (Before December 2026, you had to copy the snapshot with a key first.) Protect the database with `prevent_destroy`.",
    "w": [
      "",
      "Terraform manages the database. It never touches the rows in it.",
      "That limits the change to the one thing you wanted to save.",
      "Then the new database comes first, but it's still empty."
    ],
    "s": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Encryption.html",
    "from": [
      "devops:iacx-02"
    ]
  },
  {
    "id": "iacx-03",
    "t": "iac",
    "topics": [
      "iac"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "Three servers come from a list with `count`. You take the first name out of the list. What does the plan show?",
    "o": [
      "Changes to the other servers too, because they move up",
      "Only the first server is destroyed",
      "No changes, until you run a refresh",
      "An error, because `count` can't get smaller"
    ],
    "a": [
      0
    ],
    "e": "With `count`, each server is known by its number. When the first name goes, number 1 becomes number 0, and so on. With `for_each`, each one is known by its name, and only one is removed.",
    "w": [
      "",
      "That's what `for_each` would do.",
      "The list has changed, so there's something to do. Each plan refreshes by itself.",
      "It can. The last number is removed."
    ],
    "s": "https://developer.hashicorp.com/terraform/language/v1.10.x/meta-arguments/count",
    "from": [
      "devops:iacx-03"
    ]
  },
  {
    "id": "iacx-04",
    "t": "iac",
    "topics": [
      "iac"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "You rename a resource in the code from `web` to `frontend`. How do you keep Terraform from destroying it?",
    "o": [
      "Add a `moved` block from the old name to the new one",
      "Set `prevent_destroy` on the new name, and then apply",
      "Delete the state file, so that Terraform starts again",
      "Apply with `-refresh-only`, so that it learns the new name"
    ],
    "a": [
      0
    ],
    "e": "For Terraform, a new name is a new resource. The `moved` block says that both names mean the same thing. The plan should then show no destroy.",
    "w": [
      "",
      "The old name has no block anymore, so nothing protects it. The server is destroyed.",
      "Then Terraform forgets everything and wants to create it all.",
      "That updates the state from the real resources. It doesn't connect the new name with the old one."
    ],
    "s": "https://developer.hashicorp.com/terraform/language/block/moved",
    "from": [
      "devops:iacx-04"
    ]
  },
  {
    "id": "iacx-05",
    "t": "iac",
    "topics": [
      "iac"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "You mark a database password as `sensitive` in Terraform. Where can people still read it?",
    "o": [
      "In the state, in plain text",
      "In the plan that's shown on the screen",
      "In the lock file, next to the versions",
      "Nowhere, because `sensitive` encrypts it"
    ],
    "a": [
      0
    ],
    "e": "`sensitive` hides the value on the screen. The state still has it, so encrypt the bucket and limit who may read it. Better: let AWS make the password, or use a write-only argument, which never reaches the state.",
    "w": [
      "",
      "There it's hidden.",
      "That file has only the versions of providers and their checksums.",
      "The word only changes what Terraform prints."
    ],
    "s": "https://developer.hashicorp.com/terraform/language/manage-sensitive-data",
    "from": [
      "devops:iacx-05"
    ]
  },
  {
    "id": "iacx-06",
    "t": "iac",
    "topics": [
      "iac"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "Which job fits Ansible better than Terraform?",
    "o": [
      "Setting up packages on 40 servers that already exist",
      "Creating a network with four subnets and its routes",
      "Creating a managed database with a standby copy",
      "Knowing which cloud resources belong to which project"
    ],
    "a": [
      0
    ],
    "e": "Ansible connects to machines over SSH and brings them to the state you describe. Terraform creates the cloud resources and remembers them in its state. Many teams use both.",
    "w": [
      "",
      "Terraform does this well, and it remembers what it made.",
      "That's a cloud resource too, so it's work for Terraform.",
      "That's what Terraform's state is for."
    ],
    "s": "https://docs.ansible.com/projects/ansible/latest/getting_started/introduction.html",
    "from": [
      "devops:iacx-06"
    ]
  },
  {
    "id": "iacx-07",
    "t": "iac",
    "topics": [
      "iac"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "An Ansible run reports `changed=1` every time, although nothing really changes. One task uses `shell`. Why?",
    "o": [
      "Ansible can't know if a shell command has changed anything",
      "The server is restarted at the end of every run",
      "The task has no name, so Ansible can't remember it",
      "The SSH connection itself counts as a change"
    ],
    "a": [
      0
    ],
    "e": "Most modules look at the state first and do nothing if it's right. A plain command just runs. Use a real module, or tell Ansible when it counts as changed with `changed_when`.",
    "w": [
      "",
      "Ansible restarts nothing by itself.",
      "A name is only for people, and Ansible doesn't remember earlier runs.",
      "Connecting changes nothing."
    ],
    "s": "https://docs.ansible.com/projects/lint/rules/no-changed-when/",
    "from": [
      "devops:iacx-07"
    ]
  }
]);
