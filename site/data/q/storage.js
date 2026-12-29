// Quiz questions, primary topic Drives and RAID. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, imp (more, less or skip per role), q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "dct-st-01",
    "t": "storage",
    "topics": [
      "storage"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "What is the minimum number of drives for RAID 5, and how many drive failures can it survive?",
    "o": [
      "2 drives, survives 1",
      "3 drives, survives 1",
      "4 drives, survives 2",
      "3 drives, survives 2"
    ],
    "a": [
      1
    ],
    "e": "RAID 5 stripes data with one drive's worth of parity spread across all drives. It needs at least 3 drives and survives one failure. A second failure before the rebuild finishes loses the array.",
    "w": [
      "Two drives is the RAID 1 minimum.",
      "",
      "That describes RAID 6.",
      "RAID 5 has one parity, so it survives only one failure."
    ],
    "s": "https://www.redhat.com/en/blog/raid-intro",
    "from": [
      "technician-prep:st-01"
    ]
  },
  {
    "id": "dct-st-02",
    "t": "storage",
    "topics": [
      "storage"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "Which RAID level survives any two drive failures at once?",
    "o": [
      "RAID 0",
      "RAID 1 with two drives",
      "RAID 5",
      "RAID 6"
    ],
    "a": [
      3
    ],
    "e": "RAID 6 uses two parity blocks per stripe, needs at least 4 drives and survives any two failures. RAID 10 can survive two failures only if they are in different mirror pairs.",
    "w": [
      "RAID 0 has no redundancy; one failure loses all data.",
      "A two-drive mirror survives one failure.",
      "RAID 5 survives only one.",
      ""
    ],
    "s": "https://www.redhat.com/en/blog/raid-intro",
    "from": [
      "technician-prep:st-02"
    ]
  },
  {
    "id": "dct-st-03",
    "t": "storage",
    "topics": [
      "storage"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "Eight 4 TB drives are in RAID 10. About how much usable capacity is there?",
    "o": [
      "32 TB",
      "28 TB",
      "16 TB",
      "24 TB"
    ],
    "a": [
      2
    ],
    "e": "RAID 10 mirrors pairs and stripes across them, so usable space is half the raw space: 8 x 4 TB = 32 TB raw, 16 TB usable. It needs at least 4 drives.",
    "w": [
      "32 TB is raw capacity, which only RAID 0 gives.",
      "28 TB is what RAID 5 would give (one drive for parity).",
      "",
      "24 TB is what RAID 6 would give (two drives for parity)."
    ],
    "s": "https://www.redhat.com/en/blog/raid-intro",
    "from": [
      "technician-prep:st-03"
    ]
  },
  {
    "id": "dct-st-04",
    "t": "storage",
    "topics": [
      "storage"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "A RAID 5 array is degraded with one failed drive, which shows a fault LED in bay 3. A remote engineer asks you to pull bay 4. What do you do?",
    "o": [
      "Pull bay 4 as asked",
      "Stop and confirm: bay 4 is healthy, and pulling it would take a second drive out of a RAID 5 array and fail it",
      "Pull both bays to be safe",
      "Pull bay 4, then put it back if the array fails"
    ],
    "a": [
      1
    ],
    "e": "A degraded RAID 5 has no redundancy left. Removing a healthy drive makes it a second failure, which loses the array. Confirm the target from the fault LED, the controller's locate LED and the serial number before pulling anything. Saying \"stop and check\" here is the expected answer.",
    "w": [
      "Following a wrong instruction does not protect the data. Confirm first.",
      "",
      "Pulling two drives from RAID 5 fails the array.",
      "Putting the drive back does not undo an array failure."
    ],
    "s": "https://www.redhat.com/en/blog/raid-intro",
    "from": [
      "technician-prep:st-04"
    ]
  },
  {
    "id": "dct-st-05",
    "t": "storage",
    "topics": [
      "storage"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "less"
    },
    "q": "With Linux software RAID, what is the order to replace a failed member `/dev/sdc` in `/dev/md0`?",
    "o": [
      "`--add` the new disk, then `--fail` the old one",
      "`--fail` the old disk, `--remove` it, replace the disk, then `--add` the new one",
      "`--remove` without failing, then `--add`",
      "Reboot, then `--create` a new array"
    ],
    "a": [
      1
    ],
    "e": "mdadm uses `--fail` (mark faulty), `--remove` (detach from the array), then `--add` (add the new disk, which starts the rebuild). `--create` would build a new array and can destroy data.",
    "w": [
      "The failed member must be removed before the slot is reused.",
      "",
      "An active member cannot be removed until it is marked failed.",
      "`--create` makes a new array and is not a repair step."
    ],
    "s": "https://man.archlinux.org/man/mdadm.8.en",
    "from": [
      "technician-prep:st-05"
    ]
  },
  {
    "id": "dct-st-06",
    "t": "storage",
    "topics": [
      "storage"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "skip"
    },
    "q": "`mdadm --detail --test /dev/md0` returns exit status 1. What does that mean?",
    "o": [
      "The array is fine",
      "The array has at least one failed device (degraded)",
      "The array is unusable",
      "The command failed to run"
    ],
    "a": [
      1
    ],
    "e": "With `--test`, exit status 0 means the array is fine, 1 means degraded (at least one failed device), 2 means it has multiple failed devices and is unusable, and 4 means an error getting information. Scripts and monitors use these codes.",
    "w": [
      "That is exit status 0.",
      "",
      "That is exit status 2.",
      "That is exit status 4."
    ],
    "s": "https://man.archlinux.org/man/mdadm.8.en",
    "from": [
      "technician-prep:st-06"
    ]
  },
  {
    "id": "dct-st-07",
    "t": "storage",
    "topics": [
      "storage"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "less"
    },
    "q": "`smartctl -H /dev/sda` reports the overall health status as failing. What does the smartctl man page say this means?",
    "o": [
      "The drive is healthy",
      "The drive has failed or is predicting failure within 24 hours; back up and replace",
      "The SMART table is empty",
      "The cable is loose"
    ],
    "a": [
      1
    ],
    "e": "The smartctl man page says a failing health status means the device has failed, or is predicting its own failure within the next 24 hours. Get data copied or confirm the redundancy, then replace the drive under the normal process.",
    "w": [
      "A health check that says failing is the opposite of healthy.",
      "",
      "An empty table would not produce a failing verdict.",
      "Cable faults show as link or CRC errors, not a SMART health failure."
    ],
    "s": "https://linux.die.net/man/8/smartctl",
    "from": [
      "technician-prep:st-07"
    ]
  },
  {
    "id": "dct-st-08",
    "t": "storage",
    "topics": [
      "storage"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "skip"
    },
    "q": "In `smartctl -A` output, SMART attribute 197 is rising on a hard drive. What is it?",
    "o": [
      "Power-on hours",
      "Current pending sector count: sectors waiting to be remapped because they could not be read",
      "Drive temperature",
      "Spin-up time"
    ],
    "a": [
      1
    ],
    "e": "Attribute 197 is Current_Pending_Sector: unstable sectors the drive could not read and is waiting to remap. 198 is offline uncorrectable. A rising count is a common early sign that a drive is failing.",
    "w": [
      "Power-on hours is attribute 9.",
      "",
      "Temperature is attribute 194 or 190.",
      "Spin-up time is attribute 3."
    ],
    "s": "https://linux.die.net/man/8/smartctl",
    "from": [
      "technician-prep:st-08"
    ]
  },
  {
    "id": "dct-st-09",
    "t": "storage",
    "topics": [
      "storage"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "less"
    },
    "q": "With a Broadcom MegaRAID controller, which StorCLI action helps you find the physical drive to replace?",
    "o": [
      "`/c0/e252/s3 start locate`",
      "`/c0 delete`",
      "`/c0/v0 init full`",
      "`/c0 set factory defaults`"
    ],
    "a": [
      0
    ],
    "e": "`start locate` blinks the locate LED on that enclosure and slot, so you can match the physical bay to the controller's view. `stop locate` turns it off. The other commands change or wipe configuration and are not diagnostic.",
    "w": [
      "",
      "This deletes configuration. Never run it to find a drive.",
      "This initializes a virtual drive and erases its data.",
      "This resets the controller configuration."
    ],
    "s": "https://docs.broadcom.com/doc/12352476",
    "from": [
      "technician-prep:st-09"
    ]
  },
  {
    "id": "dct-st-10",
    "t": "storage",
    "topics": [
      "storage"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "Before you remove a hot-swap drive from a Lenovo SR650 V3, what does the procedure tell you to do with data?",
    "o": [
      "Nothing",
      "Make sure important data is backed up, and back up the RAID configuration",
      "Delete the RAID array",
      "Format the drive"
    ],
    "a": [
      1
    ],
    "e": "Lenovo tells you to back up data, and if the drive is in a RAID array to back up the RAID configuration, before removing a drive. A wrong pull or a second failure during rebuild is less costly when there is a backup.",
    "w": [
      "The procedure lists a data step before removal.",
      "",
      "Deleting the array destroys the data you are protecting.",
      "Formatting a drive is not part of a swap."
    ],
    "s": "https://pubs.lenovo.com/sr650-v3/remove_a_hot-swap_drive",
    "from": [
      "technician-prep:st-10"
    ]
  },
  {
    "id": "st-11",
    "t": "storage",
    "topics": [
      "storage"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "skip"
    },
    "q": "On a Supermicro SYS-822GA-NGR3, a drive carrier LED is red and blinks once a second. What does the system manual say it means?",
    "o": [
      "Drive failure",
      "Rebuild in progress",
      "Identify",
      "Normal activity"
    ],
    "a": [
      1
    ],
    "e": "For this system, solid red means drive failure, red blinking at 1 Hz means rebuild, and red blinking at 4 Hz means identify. Do not pull a drive that is rebuilding. LED codes differ by vendor and model.",
    "w": [
      "Failure is solid red on this system.",
      "",
      "Identify is a faster blink, 4 Hz.",
      "Red is not the normal activity colour."
    ],
    "s": "https://www.supermicro.com/en/support/manuals/product/system/sys-822ga-ngr3/Content/drive-carrier-leds.htm",
    "from": [
      "technician-prep:st-11"
    ]
  },
  {
    "id": "st-12",
    "t": "storage",
    "topics": [
      "storage"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "less"
    },
    "q": "Which file shows the state of Linux software RAID arrays, including a running resync or recovery?",
    "o": [
      "`/etc/fstab`",
      "`/proc/mdstat`",
      "`/var/log/wtmp`",
      "`/etc/hosts`"
    ],
    "a": [
      1
    ],
    "e": "`/proc/mdstat` lists each md array, its members, which ones are failed, and the progress of any resync or recovery. `mdadm --detail` gives more detail for one array.",
    "w": [
      "`/etc/fstab` lists file systems to mount at boot.",
      "",
      "`wtmp` records logins.",
      "`/etc/hosts` maps hostnames to addresses."
    ],
    "s": "https://man.archlinux.org/man/mdadm.8.en",
    "from": [
      "technician-prep:st-12"
    ]
  },
  {
    "id": "st-13",
    "t": "storage",
    "topics": [
      "storage"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "less"
    },
    "q": "A server's RAID controller is a SAS controller. The spare on the shelf is a SATA drive of the right size. Can the controller run it?",
    "o": [
      "Yes: a SAS controller accepts SATA drives, but check that the array allows mixing them",
      "No: SAS controllers accept only SAS drives",
      "Only after the server is rebooted into its setup screen",
      "Only NVMe drives work with SAS controllers"
    ],
    "a": [
      0
    ],
    "e": "SAS controllers accept SATA drives, but a SATA controller cannot run SAS drives. Whether one array may mix SAS and SATA members is set by the controller and the vendor, and CompTIA Server+ lists mismatched drives as a cause of storage problems. So a replacement should normally match the failed drive's interface, size and speed.",
    "w": [
      "",
      "SAS controllers are built to accept SATA drives as well.",
      "The controller finds a hot-swap drive without a reboot, and a reboot while the array is degraded adds risk.",
      "NVMe drives normally connect over PCIe, not through a SAS controller."
    ],
    "s": "https://www.seagate.com/support/kb/connecting-sata-drive-to-sas-controller-006170en/",
    "from": [
      "dc-it-2026-12-23:st-13"
    ]
  },
  {
    "id": "st-14",
    "t": "storage",
    "topics": [
      "storage"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "A RAID 5 array of six drives is rebuilding onto a new drive after one failure. Before the rebuild finishes, a second drive fails. What happens?",
    "o": [
      "The array fails, and its data must come from a backup",
      "Nothing: RAID 5 survives two failures",
      "The rebuild starts again from the beginning and completes",
      "The array turns itself into RAID 6"
    ],
    "a": [
      0
    ],
    "e": "RAID 5 keeps one drive's worth of parity, so it survives one failure. Until the rebuild reaches 100%, the array has no redundancy left, and a second failure loses it. So handle a degraded RAID 5 with care: no reboots, no wrong pulls, and an early rebuild. RAID 6 would have survived, because it keeps two sets of parity. The data has to come from a backup, which RAID is not.",
    "w": [
      "",
      "RAID 5 survives one failure. RAID 6 survives two.",
      "With two members missing, the parity cannot recreate the data, so there is nothing to rebuild from.",
      "A controller does not change the RAID level of an array by itself."
    ],
    "s": "https://www.redhat.com/en/blog/raid-intro",
    "from": [
      "dc-it-2026-12-23:st-14"
    ]
  },
  {
    "id": "st-15",
    "t": "storage",
    "topics": [
      "storage"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "A RAID 5 array has 12 drives. How many can fail before data is lost?",
    "o": [
      "One",
      "Two",
      "Three",
      "Six"
    ],
    "a": [
      0
    ],
    "e": "RAID 5 survives one failed drive, whatever the number of drives. RAID 6 survives two.",
    "w": [
      "",
      "Two is the answer for RAID 6.",
      "No common level survives any three.",
      "Six is possible only with mirrors, and only when no pair loses both."
    ],
    "s": "https://www.redhat.com/sysadmin/raid-intro",
    "from": [
      "research/89-technician-learning-kit-2026-12-28.md"
    ]
  },
  {
    "id": "st-16",
    "t": "storage",
    "topics": [
      "storage"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "You pulled a healthy drive out of an array by mistake. What do you do first?",
    "o": [
      "Stop, tell the lead at once, and look at the state of the array",
      "Push it back in quickly, and say nothing",
      "Pull the failed drive too, and push both back in",
      "Restart the server"
    ],
    "a": [
      0
    ],
    "e": "What happens when the drive goes back depends on the array and its controller. So nobody touches it before its state is known.",
    "w": [
      "",
      "It may start a rebuild or make things worse, and the owner has to know.",
      "With RAID 5, a second drive out takes the array down.",
      "A restart can make the damage worse."
    ],
    "s": "https://sre.google/sre-book/emergency-response/",
    "from": [
      "research/89-technician-learning-kit-2026-12-28.md"
    ]
  }
]);
