/* The tower's story between fights: what each keeper was before the star
   took them, the Herald's taunts after every crown, the innkeeper's secret,
   party banter and the recruits' name cards. Story.show() puts lines on a
   card one at a time; a press moves on. game.js decides when. */
const Story = (() => {
  'use strict';
  const INNKEEPER = 'Bram';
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
  // Each founding hero's quest: three scenes, told after boss wins.
  const quests = [
    [
      ['Kaito', 'My father carried the name Homura up these stairs. The fire in the Keep knew it.'],
      ['Kaito', 'His blade. Here, in the ice. He made it this far... and stopped to save someone.'],
      ['Kaito', 'I won’t climb for his glory. I’ll climb so nobody has to stop where he did.'],
    ],
    [
      ['Takeru', 'This shield crest... the Aoshiro guard. My order swore to hold the tower’s gate.'],
      ['Takeru', 'They held it. Every one of them. These are their marks on the wall.'],
      ['Takeru', 'Then the oath is mine now. Nobody falls behind me. Not today.'],
    ],
    [
      ['Hikari', 'The temple said the star was holy. Then why does its light feel so cold?'],
      ['Hikari', 'The keepers aren’t monsters. They’re people the light couldn’t let go of.'],
      ['Hikari', 'I can’t heal what the star did to them. But I can pray them home.'],
    ],
    [
      ['Ren', 'Someone up here owes me. A thief left this tower rich and left me behind.'],
      ['Ren', 'Found the old crew’s mark. They never got out. Nobody did. I was the lucky one.'],
      ['Ren', 'Forget the gold. I’m just going to make sure these four walk out. That’s the job.'],
    ],
    [
      ['Shion', 'Every spell I know was written by someone who climbed. I want to read the last page.'],
      ['Shion', 'The star isn’t power. It’s a hunger. The spellbooks never said that part.'],
      ['Shion', 'Then I’ll write the last page myself. “Don’t touch it.” Short, but true.'],
    ],
    [
      ['Asagi', 'Kurobane poisons were made to slay a god. My family never said which god.'],
      ['Asagi', 'It was the star. They tried to poison the star. It ate my grandmother whole.'],
      ['Asagi', 'One more dose, Grandmother. This time we finish it together.'],
    ],
  ];
  // After the ending film: what became of whoever led the party.
  const epilogues = {
    0: ['Kaito', 'Kaito hung his father’s blade over Bram’s hearth. He still trains at dawn, but now he teaches.'],
    1: ['Takeru', 'Takeru rebuilt the Aoshiro gate at the foot of the tower. Nobody climbs without a meal and a map now.'],
    2: ['Hikari', 'Hikari built a shrine on the summit where the star once hung. The keepers’ names are carved there, at rest.'],
    3: ['Ren', 'Ren gave every coin from the summit to the families in Bram’s ledger. Well. Nearly every coin.'],
    4: ['Shion', 'Shion finished the last page of the spellbook. It is very short, and it is required reading.'],
    5: ['Asagi', 'Asagi poured her family’s last poison into the well of the Abyss. Nothing has crawled out since.'],
    6: ['Jin', 'Jin found a lord at last: the innkeeper, who pays in stew. He has never been happier.'],
    7: ['Tsubaki', 'Tsubaki raised a new temple from the ruins of her old one, its doors open to every climber.'],
    8: ['Raiga', 'Raiga still can’t choose between steel and sorcery. He teaches both, badly and gladly.'],
    9: ['Yuki', 'Yuki’s foxes guard the stair now. They are rarely wrong about who should climb.'],
  };
  function ending(leader) {
    const e = epilogues[leader] || epilogues[0];
    return [
      e,
      [INNKEEPER, 'I closed the ledger tonight. Every name came home.'],
      [INNKEEPER, 'The tower is still there. It always will be. But now, so is the way back down.'],
    ];
  }
  const credits = [
    ['Spire of the Fallen Star', 'A Trocadero Arcade game'],
    ['Story, design and code', 'Trocadero Arcade, made with Claude'],
    ['Paintings, sprites, voices and music', 'Made with ChatGPT'],
    ['Animated films', 'Higgsfield (Kling) from ChatGPT key frames'],
    ['Fonts', 'Cinzel, Literata and Jersey (SIL Open Font License)'],
    ['Thank you for climbing', 'The tower remembers.'],
  ];
  // Rolling credits: a press skips, Escape too.
  function roll(done) {
    show(
      [['', '']],
      {
        kind: 'credits',
        title: 'The End',
        subtitle: 'Spire of the Fallen Star',
        done,
      },
    );
    if (!root) return;
    root.querySelector('.storybox').outerHTML =
      '<div class="storyroll">' + credits.map(([h, p]) => '<h4>' + h + '</h4><p>' + p + '</p>').join('') + '</div>';
    clearTimeout(timer);
    timer = setTimeout(() => close(), 26000);
  }
  const recruits = {
    6: 'A blade with no lord still remembers how to cut. Point me upward.',
    7: 'My oath was to a temple that fell. I’ll keep it here instead.',
    8: 'Steel or sorcery? I never could choose. So I didn’t.',
    9: 'The foxes told me you would come. They are rarely wrong.',
  };

  const past = (id) => keepers[id]?.past;
  // The inn changes as realms fall: Bram's greeting, a trophy for every
  // keeper and the regulars' gossip.
  const greetings = [
    'The Transcendent Tower takes its toll. Rest a while.',
    'The Drake’s fire went out last night. Half the town came to see the Keep go dark.',
    'Pip wrote a song about the Hollow. It’s terrible. Everyone’s singing it.',
    'Sela says the stars over Rimevault are moving again. She hasn’t slept.',
    'No more Herald’s voice in the night. First quiet sleep I’ve had in thirty years.',
    'Fen came back from the Shrine soaked and grinning. Says the water remembers you.',
    'The thunder stopped. Orin’s forge has never burned so clean.',
    'Every chair is full tonight. They came to see the party that opened the throne hall.',
    'You did it. The ledger’s closed. Sit. This round is on the house, forever.',
  ];
  const gossip = [
    ['Sela Vey', 'I charted the star’s fall. It isn’t falling down. It’s falling inward.'],
    ['Fen Ashwolf', 'The pack found tracks on the third floor. Four sets, very old. Going up.'],
    ['Pip Rowan', 'Bram used to sing, you know. Before. He had a lovely voice.'],
    ['Orin Flint', 'This buckle came off a shield on the Rimevault stair. Old Aoshiro work.'],
    ['Sela Vey', 'The blue star over the inn? It was there before the tower. It’s waiting too.'],
    ['Fen Ashwolf', 'The fox in the Sakura grove tried to lead me off a cliff. Twice.'],
  ];
  function inn(data, run) {
    const cleared = (data.clears || []).filter((n) => n > 0).length;
    const won = Number(data.summits) > 0;
    const line = run?.kills ? 'Find anything worth a few coins?' : greetings[won ? 8 : Math.min(7, cleared)];
    const chat = cleared ? gossip[(cleared + (Number(data.runs) || 0)) % gossip.length] : null;
    const trophies = (DB.zones || [])
      .map((z, i) => (Number(data.clears?.[i]) > 0 ? DB.foes[z.boss]?.[0] : null))
      .filter(Boolean);
    return { line, chat, trophies };
  }
  const quest = (id, step) => quests[id]?.[step - 1];
  // Journal pages, one per star fragment, each with a painting.
  const journal = [
    ['The fallen star', 'Before the realms had names, a star fell and caught on the tip of the tower. It never landed. It is still falling, very slowly, into whoever touches it.'],
    ['The Herald', 'The first to reach the star came back down with wings of black light and a voice that carried to every floor. He calls himself the Herald, and he serves what waits above.'],
    ['The endless stair', 'Each floor of the tower is a realm of its own, with a sky of its own. The stairs between them are older than any kingdom below.'],
    ['The Lantern Inn', 'An inn stands where the first stair begins. Nobody remembers it being built. The lantern over the door has never gone out.'],
    ['The first door', 'Bram’s ledger says the door to the Ember Keep was carved by four friends who meant to climb together. Their names are on its frame.'],
    ['The throne hall', 'At the summit is a hall with a single throne. Whoever sits there holds the star’s light, and never stands again. That was the Sovereign’s choice.'],
    ['Above the clouds', 'From the summit you can see every realm at once, stacked like lanterns. You can also see the inn, very small, very warm.'],
    ['Home', 'Bram keeps a fifth chair at the corner table. He says it’s for whoever comes down last.'],
  ];
  const pages = ['k01-star', 'k02-herald', 'k03-stairs', 'k04-inn-dusk', 'k05-door', 'throne', 'summit', 'inn'];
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
    if (!root.querySelector('.storybox')) return close();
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
    quest,
    ending,
    roll,
    inn,
    journal,
    pages,
    INNKEEPER,
    get active() {
      return !!root && !passive;
    },
  };
})();
