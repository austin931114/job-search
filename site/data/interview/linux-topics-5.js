// Linux interview guide, part 5: a device that gets too hot, and where a system and a browser keep cached files.
// Written 2026-12-24. Cloud support candidates report both. Each fact was read on the linked page that day.
(function () {
  var G = window.INTERVIEW.linux;
  G.sources = G.sources || {};
  Object.assign(G.sources, {
    "g5-apple": { t: "Apple: keep a Mac laptop within its operating temperatures", u: "https://support.apple.com/en-us/102336" },
    "g5-tdp": { t: "Wikipedia: thermal design power, and what overheating does to a CPU", u: "https://en.wikipedia.org/wiki/Thermal_design_power" },
    "g5-sensors": { t: "man page: sensors", u: "https://manpages.debian.org/trixie/lm-sensors/sensors.1.en.html" },
    "g5-ipmi": { t: "man page: ipmitool", u: "https://manpages.debian.org/trixie/ipmitool/ipmitool.1.en.html" },
    "g5-xdg": { t: "XDG base directories: where a Linux app puts its cache", u: "https://specifications.freedesktop.org/basedir-spec/latest/" },
    "g5-hier": { t: "man page: hier, with /var/cache", u: "https://manpages.debian.org/trixie/manpages/hier.7.en.html" },
    "g5-chrome": { t: "Chromium: the user data and cache folders", u: "https://chromium.googlesource.com/chromium/src/+/main/docs/user_data_dir.md" },
    "g5-maccache": { t: "Apple: the Library folder and its Caches folder", u: "https://developer.apple.com/library/archive/documentation/FileManagement/Conceptual/FileSystemProgrammingGuide/FileSystemOverview/FileSystemOverview.html" },
    "g5-wintemp": { t: "Windows: the folder for temporary files", u: "https://learn.microsoft.com/en-us/windows/win32/api/fileapi/nf-fileapi-gettemppath2w" },
    "g5-vm": { t: "Linux kernel: drop_caches", u: "https://docs.kernel.org/admin-guide/sysctl/vm.html" },
    "g5-free": { t: "man page: free, and the column buff/cache", u: "https://man7.org/linux/man-pages/man1/free.1.html" },
    "g5-mdncache": { t: "MDN: HTTP caching", u: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching" }
  });
  G.topics = (G.topics || []).concat([
    { id: "hot", group: "cpu", imp: "more", title: "A device gets too hot: how you find out why",
      why: "A cloud support associate candidate reported it in 2020. It's a test of how you search, because everybody has had a hot laptop. Data center and IT support jobs meet it for real.",
      what: "Heat has two sides: the device **makes too much**, or it **can't get rid of it**. So you look at the load first, and then at the air, the fan and the dust.",
      table: { head: ["What you see", "It points to", "What you do"],
        rows: [
          ["Hot, and the CPU is busy", "A program that uses too much", "Find it, close it or update it"],
          ["Hot, and the CPU is idle", "No air, dust, a dead fan", "Clear the vents, listen for the fan"],
          ["Hot only while it charges", "Charger or battery", "Try the right charger, and look at the battery"],
          ["Several devices in one place are hot", "The room or the rack", "Check the cooling and the way of the air"],
          ["It turns itself off", "It protects itself", "Stop using it until you know the cause"]
        ] },
      more: [
        { title: "Step by step", steps: [
          "Is it safe? If the battery is swollen, or you smell something burnt, turn it off, unplug it, and don't charge it again.",
          "Ask since when, and what changed: an update, a new place, a new program.",
          "Look at the load. Windows: Task Manager. Mac: Activity Monitor. Linux: `top`.",
          "Look at the place. Apple's limit for its laptops is a room of 95 F (35 C), on a hard surface with free vents. [[g5-apple]]",
          "Listen and look: does the fan turn, is there dust?",
          "Change one thing, wait ten minutes, and measure again."
        ] },
        { title: "On a server", code: "sensors                 # what the sensor chips measure now\nipmitool sdr            # sensors of the server board, also fans\ntop -b -n 1 | head -15  # which process uses the CPU",
          note: "`sensors` shows the readings of all sensor chips. [[g5-sensors]] `ipmitool sdr` prints the list of sensors with their readings. [[g5-ipmi]] We read the manual pages for this, and didn't run the commands on a server board." },
        "**Why heat makes it slow.** A processor that gets too hot lowers its speed. [[g5-tdp]] So \"my laptop is slow after 20 minutes\" can be a heat problem.",
        "**In the cloud**, you don't see the hardware. If an EC2 instance has a hardware problem, the system status check fails, and stop and start usually moves it to another machine."
      ],
      breaks: [
        "**Opening it first.** Look at the load and the vents before you take a screwdriver.",
        "**\"Buy a new one.\"** Often it's one program or a pillow.",
        "**Adding a fan in a hot server room** without asking why the room is hot.",
        "**Ignoring a swollen battery.** That's a safety case, not a performance case."
      ],
      checks: [
        "**Throttling:** The processor slows down to get cooler.",
        "**Ambient temperature:** How warm the air around the device is.",
        "**Thermal paste:** The material between a processor and its cooler. It can dry out after years."
      ],
      next: [
        { q: "The fan is always loud, but the CPU is at 5%.", a: "Then the heat doesn't get out, or the sensor is wrong. I'd check the vents, the dust and the place. On a laptop I'd also look for a graphics card that is busy. If it's all clean, I'd run the maker's hardware test." },
        { q: "One server in a rack is much hotter than the others.", a: "I compare it with its neighbors: same model, same load? Then I check its fans, and if something blocks the air, such as cables in the back or a missing cover plate. If a fan is dead, I plan the swap and tell the owner of the server first." },
        { q: "How do you explain it to a user on the phone?", a: "\"Please put the laptop on the table, not on the bed, and close the programs you don't need. Do you feel air coming out at the side?\" Three simple steps, one question at a time. If it turns itself off again, I'd ask them to bring it in." }
      ],
      q: "A device gets too hot. How do you find out why?",
      a: "I first ask if it's safe. A swollen battery or a burnt smell means turn it off and unplug it. If that's fine, I think of two sides. Either the device makes too much heat, or it can't get rid of it. For the first one, I open the task manager and look at the CPU. Maybe a program hangs, or an update runs in the background. For the second one, I look at the place. Is it on a bed, or in the sun? Are the vents free, does the fan turn, is there dust? I also ask since when, and what changed. Say it's hot only since Monday, and one browser tab uses a whole core. Then I close it and check again after ten minutes. If the device is hot while it does nothing, I think of the fan or the dust. In a server room, I'd compare it with its neighbors. If all of them are hot, it's the cooling of the room and not the server.",
      short: "First, is it safe? A swollen battery or a burnt smell means turn it off. Then I think of two sides: it makes too much heat, or it can't get rid of it. I look at the CPU load for a program that hangs. Then I check the place, the vents, the fan and the dust. I change one thing and measure again. If its neighbors are hot, too, it's the room.",
      points: ["**Safety first.** A swollen battery or a burnt smell means turn it off and unplug it.", "**Too much heat made?** Look at the CPU, and find the program.", "**Heat can't get out?** Check the place, the vents, the fan and the dust.", "**Since when?** Ask what changed, and change one thing at a time.", "**Compare.** If the neighbors are hot, too, it's the room or the rack."],
      basis: "know", s: "g5-apple g5-tdp g5-sensors g5-ipmi" },

    { id: "cachefiles", group: "disk", imp: "less", title: "Where does a system keep cached files, and where does a browser?",
      why: "A question list for cloud support engineers has it, dated 2026. It sounds like trivia, but the real case is a full disk, or a user who sees an old page.",
      what: "A **cache** is a copy that makes the next access faster. You can delete it, and the program makes it again. The system has two kinds: a cache in memory for files it read lately, and folders on the disk where programs put their copies.",
      table: { title: "The folders", head: ["System", "Cache of programs", "Chrome"],
        rows: [
          ["Linux", "`~/.cache`, unless `XDG_CACHE_HOME` says something else [[g5-xdg]]", "`~/.cache/google-chrome/Default` [[g5-chrome]]"],
          ["Mac", "`~/Library/Caches` [[g5-maccache]]", "`~/Library/Caches/Google/Chrome/Default` [[g5-chrome]]"],
          ["Windows", "Under `%LOCALAPPDATA%`; temporary files in `%TEMP%` [[g5-wintemp]]", "Inside the profile folder, under `%LOCALAPPDATA%\\Google\\Chrome\\User Data` [[g5-chrome]]"]
        ] },
      more: [
        "**The cache in memory.** Linux keeps files it has read in free memory. The command `free -h` shows it in the column buff/cache. [[g5-free]] It isn't lost memory: the system gives it back when a program needs it.",
        "**Linux programs that run for the whole system** put theirs in `/var/cache`. [[g5-hier]]",
        { title: "Find out what fills the disk", code: "du -sh ~/.cache\ndu -h -d 1 ~/.cache | sort -h | tail -6",
          note: "The second line shows the five biggest folders, and the total as the last line." },
        { title: "Empty it the right way", items: [
          "Use the program's own button or command first, for example the browser's settings.",
          "Close the program before you delete its cache folder.",
          "Don't empty the memory cache to \"help\" the server. There's a switch for it, `drop_caches`, but the system then has to read everything from the disk again. [[g5-vm]]"
        ] },
        "**A browser cache isn't the only cache.** The page can also wait in a shared cache on the way, such as a CDN. [[g5-mdncache]] If a private window shows the old page, too, look there."
      ],
      breaks: [
        "**Mixing up cache and cookies.** If you delete the cookies, the user is signed out. If you delete the cache, only the next load is slower.",
        "**\"Memory is full\" because of buff/cache.** Look at the column available.",
        "**Deleting folders at random.** Settings and data often stand next to the cache."
      ],
      checks: [
        "**Page cache:** The files that Linux keeps in memory.",
        "**Temporary file:** A file that a program needs only for now. A cache is for later.",
        "**Hard reload:** The browser loads the page again without its cache."
      ],
      next: [
        { q: "A user still sees the old page after a release. What do you do?", a: "I ask them to open it in a private window. If it's new there, their browser cache is the reason, and a hard reload helps. If it's old there, too, I look at the CDN and at the cache headers of the page, because then everybody has the problem." },
        { q: "Is it safe to delete everything in ~/.cache?", a: "By its purpose, yes: a program must be able to work without it. I'd close the programs first. Some then need to download a lot again, so on a slow line I'd delete only the biggest folder." },
        { q: "Why does a second read of a big file go so much faster?", a: "The first read came from the disk, and Linux kept the file in memory. The second one comes from there. That's why I repeat a speed test, and say if the cache was cold or warm." }
      ],
      q: "Where does an operating system keep cached files, and where does a browser?",
      a: "There are two places. The first is memory. The system keeps files it read lately in free memory, so the next read is fast. That's why a healthy Linux server shows little free memory. The second place is folders on the disk. On Linux, programs use a folder called dot cache in the home folder. On a Mac, it's Library, Caches. On Windows, it's under the user's local app data. The browser keeps its cache there, too. Chrome has its own folder in each of these places, one per profile. I'd need that in two cases. One is a full disk. Then I check which cache is the biggest, and empty it from inside the program. The other is a user who sees an old page. I ask for a private window first. If the page is new there, it's the browser cache. If not, I look at the CDN. A cache is only a copy, so it can go. Cookies are different, because then the user is signed out.",
      short: "In two places. In memory, the system keeps files it read lately, so the next read is fast. On the disk, programs have cache folders: dot cache in the home folder on Linux, Library Caches on a Mac, and local app data on Windows. A browser keeps its cache there, too, one folder per profile. A cache is only a copy, so I can empty it when the disk is full.",
      points: ["**In memory.** The system keeps files it read lately. The next read is fast.", "**On the disk.** `~/.cache` on Linux, `~/Library/Caches` on a Mac, local app data on Windows.", "**The browser** has its own folder there, one per profile.", "**It's only a copy.** You can empty it, and the program makes it again.", "**Old page?** Try a private window first, then look at the CDN."],
      basis: "know", s: "g5-xdg g5-hier g5-chrome g5-maccache g5-wintemp g5-vm g5-free g5-mdncache" }
  ]);
})();
