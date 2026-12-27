/* The tower's story between fights: what each keeper was before the star
   took them, the Herald's taunts after every crown, the innkeeper's secret,
   party banter and the recruits' name cards. Story.show() puts lines on a
   card one at a time; a press moves on. game.js decides when. */
const Story = (() => {
  'use strict';
  const INNKEEPER = 'Garrow';
  // Before the fight (second line) and as they fall.
  const keepers = {
    drake: {
      past: 'I climbed once, like you. I took the first crown and swore I would go higher. The fire liked me better.',
      fall: 'The Keep... grows cold. Beyond the hollow the Regent waits. She was my sworn companion.',
    },
    regent: {
      past: 'I came here with a lantern and a name. The hollow took both, and gave me roots.',
      fall: 'Go, then. North, where the frost keeps the one who loved me.',
    },
    titan: {
      past: 'I... CLIMBED... FOR HER. I FROZE... WAITING.',
      fall: 'Warm... at last. The eclipse above... beware its herald.',
    },
    seraph: {
      past: 'I carried my master’s word down every stair. I was the first to reach the star.',
      fall: 'You think the Herald was the end? I was only the messenger. The tide below remembers.',
    },
    mizuchi: {
      past: 'Pilgrims built this shrine to keep me asleep. I was one of them.',
      fall: 'The water... recedes. Listen for the drums in the crags.',
    },
    raikou: {
      past: 'I came for the fight! I stayed for the fight! Still the best fight I ever had!',
      fall: 'HA... good fight. The fox among the blossoms... she won’t play fair.',
    },
    kuzunoha: {
      past: 'I lost my way among these petals a hundred springs ago. So I keep everyone lost with me.',
      fall: 'The petals fall... The throne is open now. He is waiting for you.',
    },
    sovereign: {
      past: 'I was the first of all of them. I touched the star... and it would not let go.',
      fall: 'The light... it was never mine to hold.',
    },
  };
  // After each crown, a voice from above (realm index 0-6).
  const herald = [
    ['The Herald', 'One crown falls. The tower has many more. Climb, little sparks.'],
    ['The Herald', 'The hollow is silent. How touching. My master is watching you.'],
    ['The Herald', 'Rimevault thaws... Come up to the eclipse, then. I will meet you myself.'],
    ['A voice from the Abyss', 'My Herald falls, and still you climb. Good. Come closer.'],
    ['A voice from the Abyss', 'The flood bows to you. The Abyss does not.'],
    ['A voice from the Abyss', 'Thunder means nothing where I wait.'],
    ['A voice from the Abyss', 'No more keepers. Only me. Come home to the dark.'],
  ];
  // The innkeeper's secret, told a piece at a time as realms are cleared.
  const secret = [
    [2, [[INNKEEPER, 'You’ve noticed the old pages of my ledger. Every name there climbed. Not all of them came down.']]],
    [
      4,
      [
        [INNKEEPER, 'I’ll tell you something. That first name, in the faded ink? That’s mine.'],
        [INNKEEPER, 'I climbed too, a lifetime ago, with three friends.'],
      ],
    ],
    [
      6,
      [
        [INNKEEPER, 'I reached the throne hall. I saw the star... and I ran.'],
        [INNKEEPER, 'My friends didn’t. Their names are still in this book, waiting.'],
        [INNKEEPER, 'Bring them home. Close the ledger for me.'],
      ],
    ],
  ];
  // Pairs who talk on the road and at the campfire (class ids).
  const banter = [
    [0, 1, 'Takeru, you’re standing in front of me again.', 'Someone has to. You charge in like the fire’s chasing you.'],
    [0, 4, 'Shion, set my sword on fire again.', 'Ask nicely and I might not set you on fire too.'],
    [2, 4, 'Your spells hum when you’re nervous.', 'And your prayers get louder. We’re even.'],
    [3, 5, 'You’ve been mixing something in that flask all day.', 'Stand downwind and you’ll live longer.'],
    [1, 2, 'Stay behind my shield, Hikari.', 'Only if you let me heal the dents.'],
    [3, 0, 'Bet I land the first hit.', 'Loser carries the potions.'],
    [2, 3, 'Ren, give the merchant back his coin purse.', 'He’ll find it. Eventually.'],
    [5, 4, 'Fire and poison. We’d make a terrible dinner party.', 'Or the best one.'],
    [0, 2, 'Do the gods listen this high up?', 'They listen everywhere. They just answer slower.'],
    [1, 3, 'Keep to the formation.', 'I am. The formation just doesn’t know where I am.'],
    [6, 8, 'You fight like you’re showing off.', 'Because I am.'],
    [7, 9, 'The spirits are quiet tonight.', 'They’re listening to you pray.'],
    [6, 0, 'Your stance is sloppy.', 'Sloppy and still standing.'],
    [9, 2, 'Your light scares my foxes.', 'Tell them it’s warm, not angry.'],
  ];
  const recruits = {
    6: 'A blade with no lord still remembers how to cut. Point me upward.',
    7: 'My oath was to a temple that fell. I’ll keep it here instead.',
    8: 'Steel or sorcery? I never could choose. So I didn’t.',
    9: 'The foxes told me you would come. They are rarely wrong.',
  };

  const past = (id) => keepers[id]?.past;
  function outro(bossId, zone) {
    const lines = [];
    const name = DB.foes[bossId]?.[0] || 'Keeper';
    if (keepers[bossId]?.fall) lines.push([name, keepers[bossId].fall]);
    if (herald[zone]) lines.push(herald[zone]);
    return lines;
  }
  // The next piece of the secret, if the party has earned one it hasn't heard.
  function innkeeper(data) {
    const cleared = (data.clears || []).filter((n) => n > 0).length;
    const heard = Number(data.secret) || 0;
    const next = secret.findIndex(([need], i) => i >= heard && cleared >= need);
    if (next < 0) return null;
    data.secret = next + 1;
    return secret[next][1];
  }
  // A pair in this party who haven't spoken yet this climb.
  function chatter(g, seed = 0) {
    const ids = g.heroes.filter((h) => h.hp).map((h) => h.id);
    const said = (g.banter ||= []);
    const options = banter.map((b, i) => [b, i]).filter(([[a, b], i]) => ids.includes(a) && ids.includes(b) && !said.includes(i));
    if (!options.length) return null;
    const [[a, b, la, lb], i] = options[seed % options.length];
    said.push(i);
    return [
      [DB.classes[a].given, la],
      [DB.classes[b].given, lb],
    ];
  }

  // The card overlay. One line at a time; a press (or 6 seconds) moves on.
  let queue = [],
    root = null,
    done = null,
    timer = 0,
    typed = 0,
    shownAt = 0,
    passive = false;
  function show(lines, opts = {}) {
    if (!lines?.length) return opts.done?.();
    if (passive === false && root) return opts.done?.();
    close(true);
    passive = !!opts.passive;
    queue = lines.slice();
    done = opts.done || null;
    root = document.createElement('div');
    root.className = 'storycard' + (opts.portrait ? ' withportrait' : '') + (opts.kind ? ' ' + opts.kind : '');
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-live', 'polite');
    root.innerHTML =
      (opts.portrait ? '<div class="storyportrait">' + opts.portrait + '</div>' : '') +
      (opts.title ? '<div class="storytitle"><small>' + (opts.subtitle || '') + '</small><b>' + opts.title + '</b></div>' : '') +
      '<div class="storybox"><b></b><p></p>' +
      (passive ? '' : '<span class="press">Press to continue</span>') +
      '</div>';
    root.addEventListener('click', next);
    document.body.append(root);
    requestAnimationFrame(() => root?.classList.add('on'));
    step();
  }
  function step() {
    const line = queue.shift();
    if (!line) return close();
    root.querySelector('.storybox b').textContent = line[0];
    const p = root.querySelector('.storybox p');
    p.textContent = line[1];
    p.classList.remove('typed');
    void p.offsetWidth;
    p.classList.add('typed');
    shownAt = performance.now();
    clearTimeout(timer);
    timer = setTimeout(next, (passive ? 1600 : 2400) + line[1].length * 45);
  }
  function next() {
    if (!root || performance.now() - shownAt < 250) return;
    if (passive && queue.length === 0) return close();
    step();
  }
  function close(silent) {
    clearTimeout(timer);
    if (root) {
      const el = root;
      el.classList.remove('on');
      setTimeout(() => el.remove(), 300);
    }
    root = null;
    queue = [];
    const finish = done;
    done = null;
    if (!silent) finish?.();
  }
  // Keys and pad buttons go to the card while it is up.
  addEventListener(
    'keydown',
    (e) => {
      if (!root || passive) return;
      if ([' ', 'Enter', 'Escape'].includes(e.key)) {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (e.key === 'Escape') close();
        else next();
      }
    },
    true,
  );
  return {
    show,
    next,
    close,
    past,
    outro,
    innkeeper,
    chatter,
    recruits,
    INNKEEPER,
    get active() {
      return !!root && !passive;
    },
  };
})();
