(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var d=1600,f={globalRateMult:1,optimalDietBonus:1.25,starvingPenalty:.2,postAdultBaseRate:.24,postAdultDecay:1.45,elderBaseRate:.058,elderDecay:2.15,minRateFloor:.0025,sizeLogAmp:.88,sizeLogSlope:1.38,sauropodSizeLogAmp:.36,alphaFrameBonus:1.1},k=[{id:`hatchling`,label:`Hatchling`,minGrowth:0,minSize:0,nextGrowth:.15,nextSize:.44},{id:`juvenile`,label:`Juvenile`,minGrowth:.15,minSize:.44,nextGrowth:.45,nextSize:.69},{id:`subadult`,label:`Sub-Adult`,minGrowth:.45,minSize:.69,nextGrowth:.8,nextSize:.9},{id:`adult`,label:`Adult`,minGrowth:.8,minSize:.9,nextGrowth:1.26,nextSize:1.25},{id:`prime`,label:`Prime`,minGrowth:1.26,minSize:1.25,nextGrowth:1.88,nextSize:1.65},{id:`elder`,label:`Elder`,minGrowth:1.88,minSize:1.65,nextGrowth:3.35,nextSize:2.2},{id:`ancient`,label:`Ancient`,minGrowth:3.35,minSize:2.2,nextGrowth:1/0,nextSize:1/0}];function A(e){let t=Math.max(0,e);if(t<1)return 1;if(t<2){let e=t-1;return Math.max(f.elderBaseRate,f.postAdultBaseRate/(1+f.postAdultDecay*e))}let n=t-2;return Math.max(f.minRateFloor,f.elderBaseRate/(1+f.elderDecay*n))}function i(e,t=null){let n=Math.max(0,e);return n<=1?.28+.72*n**.82:1+(t&&t.isSauropod?f.sauropodSizeLogAmp:f.sizeLogAmp)*Math.log(1+f.sizeLogSlope*(n-1))}function a(e,t=null){let n=i(e,t),r=0;for(let t=k.length-1;t>=0;t--)if(e>=k[t].minGrowth){r=t;break}let a=k[r],o=k[r+1]||null,s=100;if(o){let t=Math.max(.001,o.minGrowth-a.minGrowth);s=Math.max(0,Math.min(100,(e-a.minGrowth)/t*100))}return{id:a.id,label:a.label,isAdultOrOlder:e>=.8,isSubAdultOrOlder:e>=.45,sizeMult:n,stagePct:s,nextLabel:o?o.label:`Uncapped`,growthPctDisplay:Math.round(e*100)}}function o(e,t,n=!1){let r=i(t,e),a=r*(n?f.alphaFrameBonus:1),o=e.adultWeightKg*r**2.75,s=Math.round(e.baseHp*r**1.35*(n?1.08:1)),c=Math.round(e.baseDamage*r**1.25*(n?1.06:1)),l=Math.round(e.baseStamina*Math.max(.55,r)**.45),u=r<1?.72+.28*r:Math.max(.84,1+.04*Math.min(.4,r-1)-.06*Math.max(0,r-1.4));return{sizeMult:r,visualScale:a,weightKg:o,maxHp:s,biteDamage:c,maxStamina:l,walkSpeed:e.walkSpeed*u,runSpeed:e.runSpeed*u,swimSpeed:(e.swimSpeed||e.runSpeed*.55)*u,flySpeed:(e.flySpeed||0)*u,glideSpeed:(e.glideSpeed||0)*u,needDrainFactor:1/Math.max(.55,r)**.55,hitRadius:e.baseRadius*a,attackReach:e.baseReach*a}}function s(e){return e<1e3?`${Math.max(1,Math.round(e))} kg`:e<1e4?`${(e/1e3).toFixed(2)} t`:`${(e/1e3).toFixed(1)} t`}var c=[{id:`utahraptor`,name:`Utahraptor`,diet:`carnivore`,category:`carnivore`,sizeClass:`Medium`,difficulty:`Easy`,tier:`Pack Ambusher`,bodyPlan:`biped_raptor`,biomes:[`jungle`,`plains`],adultMinutes:55,adultWeightKg:520,baseHp:220,baseDamage:38,bleedPower:14,baseStamina:135,walkSpeed:7.2,runSpeed:15.8,baseRadius:1.35,baseReach:3.1,baseHeight:2.2,baseLength:5.5,specialName:`Pounce Latch`,specialDesc:`Leaps forward, inflicting heavy bleed and momentum burst.`,specialCooldown:6.5,contestType:`spar`,contestName:`Sparring Duel`,colors:{primary:`#9c5b34`,secondary:`#dca86c`,belly:`#f2e2c4`,accent:`#cf3e2a`,alphaPrimary:`#5e311a`,alphaAccent:`#ff5233`,eye:`#ffc93b`,pattern:`stripes`},description:`Fast, cunning pack hunter with sickle claws and a feathered tail plume. Thrives by flanking prey with its pack.`,alphaNames:[`Vexclaw`,`Korrak`,`Sablefang`,`Riven`,`Ashstride`],memberNames:[`Talon`,`Bramble`,`Scythe`,`Kestrel`,`Dusk`,`Silt`,`Flint`]},{id:`dilophosaurus`,name:`Dilophosaurus`,diet:`carnivore`,category:`carnivore`,sizeClass:`Medium`,difficulty:`Medium`,tier:`Venom Stalker`,bodyPlan:`biped_dilo`,biomes:[`jungle`,`swamp`],adultMinutes:60,adultWeightKg:440,baseHp:205,baseDamage:34,bleedPower:12,baseStamina:130,walkSpeed:7,runSpeed:14.8,baseRadius:1.3,baseReach:3,baseHeight:2.3,baseLength:5.8,specialName:`Venom Spit`,specialDesc:`Spits corrosive venom that blinds, slows, and poisons prey from range.`,specialCooldown:5.5,contestType:`spar`,contestName:`Venom Feint Duel`,colors:{primary:`#3f8a60`,secondary:`#b3d466`,belly:`#e8efd0`,accent:`#f07b2e`,alphaPrimary:`#24593c`,alphaAccent:`#ff9436`,eye:`#ffe859`,pattern:`rosettes`},description:`Crested nocturnal ambush predator with an intimidating neck frill and blinding venom spit. Deadly in jungle mist and night.`,alphaNames:[`Virex`,`Mirecrest`,`Nox`,`Slickscale`,`Biletooth`],memberNames:[`Moss`,`Spitfire`,`Shade`,`Fern`,`Cobra`,`Glint`,`Reed`]},{id:`carnotaurus`,name:`Carnotaurus`,diet:`carnivore`,category:`carnivore`,sizeClass:`Large`,difficulty:`Medium`,tier:`Horned Sprinter`,bodyPlan:`biped_carno`,biomes:[`plains`,`beach`],turnRateMult:.48,adultMinutes:75,adultWeightKg:1950,baseHp:410,baseDamage:66,bleedPower:16,baseStamina:148,walkSpeed:7.6,runSpeed:18.2,baseRadius:1.9,baseReach:4.1,baseHeight:3.35,baseLength:8.2,specialName:`Bull-Horn Ram`,specialDesc:`Blistering straight-line headbutt charge that knocks prey flying and fractures bone, with wide turning radius.`,specialCooldown:6.5,contestType:`shove`,contestName:`Horn-Ram Duel`,colors:{primary:`#a84432`,secondary:`#c77c52`,belly:`#e6d4ba`,accent:`#e87a2e`,alphaPrimary:`#6b251b`,alphaAccent:`#ff8a33`,eye:`#ffcc3d`,pattern:`rosettes`},description:`Blistering-fast plains pursuit predator crowned with bull-like brow horns and vestigial arms. Unmatched straight-line speed, wide turning arc.`,alphaNames:[`Redbull`,`Taurix`,`Scorchhorn`,`Vanguard`,`Cindercharge`],memberNames:[`Bolt`,`Dustrunner`,`Spark`,`Brim`,`Kestrel`,`Blaze`,`Dart`]},{id:`allosaurus`,name:`Allosaurus`,diet:`carnivore`,category:`carnivore`,sizeClass:`Large`,difficulty:`Medium`,tier:`Mid Apex`,bodyPlan:`biped_theropod`,biomes:[`plains`,`jungle`,`mountains`],adultMinutes:80,adultWeightKg:2400,baseHp:460,baseDamage:72,bleedPower:22,baseStamina:118,walkSpeed:6.4,runSpeed:13.4,baseRadius:2.1,baseReach:4.4,baseHeight:3.5,baseLength:8.6,specialName:`Rending Bite`,specialDesc:`Lunges with serrated jaws, tearing deep bleeding wounds.`,specialCooldown:7,contestType:`roar`,contestName:`Roar & Display Clash`,colors:{primary:`#58748c`,secondary:`#ba6e4c`,belly:`#e3dbc8`,accent:`#de5f2f`,alphaPrimary:`#354859`,alphaAccent:`#ff6f33`,eye:`#ffba42`,pattern:`tiger`},description:`Relentless pursuit predator crowned with sharp brow horns. Balances crushing bite force with endurance to run down large herds.`,alphaNames:[`Ironjaw`,`Ravage`,`Dreadhorn`,`Stormmaw`,`Gorgon`],memberNames:[`Slate`,`Crag`,`Cinder`,`Bane`,`Grim`,`Ridge`,`Vane`]},{id:`tyrannosaurus`,name:`Tyrannosaurus`,diet:`carnivore`,category:`carnivore`,sizeClass:`Apex`,difficulty:`Hard`,tier:`Top Apex`,bodyPlan:`biped_rex`,biomes:[`plains`,`jungle`],adultMinutes:120,adultWeightKg:8200,baseHp:820,baseDamage:145,bleedPower:18,baseStamina:95,walkSpeed:5.8,runSpeed:11.4,baseRadius:2.8,baseReach:5.4,baseHeight:4.6,baseLength:11.5,specialName:`Bone-Crush Roar`,specialDesc:`Shattering bite that fractures legs plus a terrifying roar that scatters smaller dinos.`,specialCooldown:9,contestType:`roar`,contestName:`Apex Roar Contest`,colors:{primary:`#7a6948`,secondary:`#b89456`,belly:`#dfd2b2`,accent:`#bf3e2c`,alphaPrimary:`#4d3f2a`,alphaAccent:`#e64932`,eye:`#ffba33`,pattern:`tiger`},description:`Sovereign apex predator of Primal Isle. Slow, perilous growth to adulthood—unmatched bone-crushing jaws and earth-shaking roar once grown.`,alphaNames:[`Sovereign`,`Rexar`,`Obsidian`,`Goliath`,`Bloodcrown`],memberNames:[`Onyx`,`Brimstone`,`Titan`,`Fang`,`Kodiak`,`Harrow`,`Pyre`]},{id:`hypsilophodon`,name:`Hypsilophodon`,diet:`herbivore`,category:`herbivore`,sizeClass:`Small`,difficulty:`Easy`,tier:`Burrow Runner`,bodyPlan:`biped_hypsi`,biomes:[`jungle`,`plains`],adultMinutes:45,adultWeightKg:55,baseHp:110,baseDamage:16,bleedPower:0,baseStamina:165,walkSpeed:7.4,runSpeed:16.5,baseRadius:.85,baseReach:2,baseHeight:1.25,baseLength:2.6,specialName:`Burrow Hide`,specialDesc:`Darts into low brush camouflage, masking scent and regaining stamina rapidly.`,specialCooldown:6,contestType:`spar`,contestName:`Agility Display`,colors:{primary:`#8ea656`,secondary:`#dfd095`,belly:`#f5f0dc`,accent:`#e8993a`,alphaPrimary:`#5d7332`,alphaAccent:`#ffad3d`,eye:`#4a321a`,pattern:`stripes`},description:`Tiny, lightning-fast forest runner. Survives by keen senses, hiding in dense ferns, and darting away from every shadow.`,alphaNames:[`Swiftleaf`,`Pippin`,`Briar`,`Bramblefoot`,`Sprig`],memberNames:[`Clover`,`Twig`,`Fernie`,`Acorn`,`Pebble`,`Dew`,`Cricket`]},{id:`pachycephalosaurus`,name:`Pachycephalosaurus`,diet:`herbivore`,category:`herbivore`,sizeClass:`Medium`,difficulty:`Easy`,tier:`Dome Charger`,bodyPlan:`biped_pachy`,biomes:[`plains`,`mountains`],adultMinutes:60,adultWeightKg:480,baseHp:280,baseDamage:56,bleedPower:0,baseStamina:132,walkSpeed:6.6,runSpeed:13.8,baseRadius:1.35,baseReach:3.1,baseHeight:2.1,baseLength:4.8,specialName:`Headbutt Charge`,specialDesc:`Bone-domed sprint impact that stuns, fractures, and sends attackers flying.`,specialCooldown:6,contestType:`shove`,contestName:`Headbutt Clash`,colors:{primary:`#a86e48`,secondary:`#ddb076`,belly:`#efe0be`,accent:`#e8c14d`,alphaPrimary:`#6e4226`,alphaAccent:`#ffd24a`,eye:`#f2a833`,pattern:`stripes`},description:`Feisty bipedal herbivore armed with a 10-inch solid bone dome. Settles herd disputes with thunderous headbutt clashes.`,alphaNames:[`Ramhorn`,`Boulder`,`Kragg`,`Hammerhead`,`Cairn`],memberNames:[`Flint`,`Stomp`,`Basalt`,`Knuckle`,`Ochre`,`Tuff`,`Rubble`]},{id:`parasaurolophus`,name:`Parasaurolophus`,diet:`herbivore`,category:`herbivore`,sizeClass:`Large`,difficulty:`Easy`,tier:`Herd Caller`,bodyPlan:`quad_para`,biomes:[`plains`,`river`,`lake`,`swamp`],adultMinutes:70,adultWeightKg:2900,baseHp:470,baseDamage:48,bleedPower:0,baseStamina:145,walkSpeed:6.8,runSpeed:14.2,baseRadius:2.1,baseReach:4,baseHeight:3.4,baseLength:8.8,specialName:`Resonant Crest Call`,specialDesc:`Trumpeting call restores herd stamina, boosts speed, and reveals nearby predators.`,specialCooldown:8.5,contestType:`roar`,contestName:`Crest Trumpet Contest`,colors:{primary:`#4b968c`,secondary:`#dfd2a6`,belly:`#f2ecd6`,accent:`#e3813e`,alphaPrimary:`#2c665f`,alphaAccent:`#ff9645`,eye:`#ffd052`,pattern:`stripes`},description:`Graceful crested hadrosaur with unmatched stamina and echoing trumpet calls that coordinate entire herds across the plains.`,alphaNames:[`Windhorn`,`Solis`,`Echo`,`Crestfall`,`Aurelia`],memberNames:[`Lark`,`Reed`,`Brook`,`Saffron`,`Mallow`,`Breeze`,`Willow`]},{id:`stegosaurus`,name:`Stegosaurus`,diet:`herbivore`,category:`herbivore`,sizeClass:`Large`,difficulty:`Medium`,tier:`Thagomizer Tank`,bodyPlan:`quad_stego`,biomes:[`plains`,`jungle`],adultMinutes:90,adultWeightKg:4800,baseHp:690,baseDamage:112,bleedPower:28,baseStamina:102,walkSpeed:5,runSpeed:9.8,baseRadius:2.45,baseReach:5,baseHeight:3.6,baseLength:9.2,specialName:`Thagomizer Swipe`,specialDesc:`Sweeps four razor tail spikes in a wide arc, dealing massive bleed damage.`,specialCooldown:6.5,contestType:`shove`,contestName:`Plate & Tail Shove`,colors:{primary:`#668250`,secondary:`#b5a46e`,belly:`#dfd6b4`,accent:`#cf5832`,alphaPrimary:`#3f572e`,alphaAccent:`#f26a36`,eye:`#e8ad38`,pattern:`armor`},description:`Armored herbivore lined with towering dorsal plates and a lethal four-spiked tail. Even apex predators think twice before closing in.`,alphaNames:[`Spireback`,`Thornwall`,`Brambleplate`,`Ironridge`,`Bastion`],memberNames:[`Mossback`,`Cedar`,`Lichen`,`Bough`,`Ridge`,`Slate`,`Oaken`]},{id:`ankylosaurus`,name:`Ankylosaurus`,diet:`herbivore`,category:`herbivore`,sizeClass:`Large`,difficulty:`Easy`,tier:`Armored Tank`,bodyPlan:`quad_ankylo`,biomes:[`plains`,`jungle`,`mountains`],hasArmorTuck:!0,adultMinutes:90,adultWeightKg:6200,baseHp:940,baseDamage:128,bleedPower:8,baseStamina:95,walkSpeed:4.3,runSpeed:7.8,baseRadius:2.55,baseReach:5.2,baseHeight:2.25,baseLength:8,specialName:`Tail-Club Shatter & Tuck`,specialDesc:`Swings its bone-club tail to fracture attackers’ legs and hunkers down into an armored shell (-60% damage taken).`,specialCooldown:6.5,contestType:`shove`,contestName:`Tail-Club Clash`,colors:{primary:`#7c7059`,secondary:`#b3a07e`,belly:`#d9cfb6`,accent:`#c47135`,alphaPrimary:`#4f4636`,alphaAccent:`#e68238`,eye:`#f2b840`,pattern:`armor`},description:`Low-slung living tank clad in fused osteoderm armor plates and lateral spikes. Its massive bony tail club shatters predator legs on contact.`,alphaNames:[`Ironclad`,`Maceback`,`Anvil`,`Cragshell`,`Bulwark`],memberNames:[`Cobble`,`Flint`,`Shale`,`Pebble`,`Granite`,`Bram`,`Krag`]},{id:`triceratops`,name:`Triceratops`,diet:`herbivore`,category:`herbivore`,sizeClass:`Apex`,difficulty:`Medium`,tier:`Horned Fortress`,bodyPlan:`quad_trike`,biomes:[`plains`,`jungle`],adultMinutes:105,adultWeightKg:7600,baseHp:860,baseDamage:132,bleedPower:20,baseStamina:98,walkSpeed:5.2,runSpeed:10.6,baseRadius:2.7,baseReach:5,baseHeight:3.7,baseLength:9.6,specialName:`Gore Charge`,specialDesc:`Lowers its colossal horned frill and charges, impaling predators with heavy knockback.`,specialCooldown:8,contestType:`shove`,contestName:`Horn-Lock Shove`,colors:{primary:`#8c7a64`,secondary:`#c4a882`,belly:`#e6dac0`,accent:`#cf5e34`,alphaPrimary:`#574838`,alphaAccent:`#f07036`,eye:`#ffbe40`,pattern:`mottled`},description:`Living fortress of Primal Isle. Massive bony shield frill and twin brow horns capable of standing toe-to-toe against Tyrannosaurus.`,alphaNames:[`Crownhorn`,`Aegis`,`Shieldbreaker`,`Tauron`,`Monolith`],memberNames:[`Granite`,`Ochre`,`Bramble`,`Anvil`,`Terra`,`Flint`,`Stout`]},{id:`argentinosaurus`,name:`Argentinosaurus`,diet:`herbivore`,category:`herbivore`,sizeClass:`Colossal`,difficulty:`Extreme`,tier:`Colossal Titanosaur`,bodyPlan:`quad_sauropod_tall`,biomes:[`plains`,`jungle`],isSauropod:!0,adultMinutes:165,adultWeightKg:72e3,baseHp:2400,baseDamage:240,bleedPower:10,baseStamina:110,walkSpeed:4.4,runSpeed:7.4,baseRadius:4.6,baseReach:9.5,baseHeight:11.8,baseLength:28,specialName:`Earthshaker Stomp`,specialDesc:`Rears and slams massive forefeet down, shaking the island, crushing attackers, and scattering smaller dinosaurs.`,specialCooldown:9.5,contestType:`shove`,contestName:`Neck-Wrestle Dominance`,colors:{primary:`#918b74`,secondary:`#bfb496`,belly:`#e0d9c3`,accent:`#c98e4d`,alphaPrimary:`#5e5948`,alphaAccent:`#e6a44e`,eye:`#e8b448`,pattern:`mottled`},description:`Towering sky-grazing titanosaur—one of the largest land animals to ever walk the earth. Browses treetops in slow migrating herds; small dinosaurs flee its thunderous steps.`,alphaNames:[`Skyreach`,`Colossus`,`Pillar`,`Highcrown`,`Worldstrider`],memberNames:[`Canopy`,`Loam`,`Bough`,`Summit`,`Alder`,`Silt`,`Mesa`]},{id:`dreadnoughtus`,name:`Dreadnoughtus`,diet:`herbivore`,category:`herbivore`,sizeClass:`Colossal`,difficulty:`Extreme`,tier:`Armored Titanosaur`,bodyPlan:`quad_sauropod_bulk`,biomes:[`plains`,`river`],isSauropod:!0,adultMinutes:170,adultWeightKg:65e3,baseHp:2650,baseDamage:255,bleedPower:18,baseStamina:108,walkSpeed:4.1,runSpeed:6.9,baseRadius:4.9,baseReach:10.2,baseHeight:9.8,baseLength:26,specialName:`Titan Tail Whip`,specialDesc:`Sweeps its colossal muscular tail in a wide arc, shattering bones and hurling predators back.`,specialCooldown:9,contestType:`shove`,contestName:`Shoulder-Check Clash`,colors:{primary:`#7b8085`,secondary:`#b0a18e`,belly:`#d9d1c3`,accent:`#b3623e`,alphaPrimary:`#4c5157`,alphaAccent:`#db7442`,eye:`#f0b643`,pattern:`mottled`},description:`"Fears Nothing." Bulkier, broader-shouldered titanosaur with a devastating muscular tail whip. Slowest to mature, virtually untouchable once grown.`,alphaNames:[`Dreadnought`,`Ironmountain`,`Bastion`,`Quake`,`Unbroken`],memberNames:[`Basalt`,`Crag`,`Cairn`,`Ridge`,`Gorge`,`Flint`,`Stony`]},{id:`quetzalcoatlus`,name:`Quetzalcoatlus`,diet:`carnivore`,category:`flyer_swimmer`,sizeClass:`Large`,difficulty:`Medium`,tier:`Sky Titan`,bodyPlan:`flyer_quetz`,biomes:[`beach`,`mountains`,`lake`],canFly:!0,canFish:!0,flockSize:3,adultMinutes:75,adultWeightKg:260,baseHp:215,baseDamage:46,bleedPower:10,baseStamina:155,walkSpeed:5.2,runSpeed:9.8,flySpeed:22,glideSpeed:16.5,baseRadius:1.8,baseReach:4.2,baseHeight:4.8,baseLength:6.4,wingspan:11.5,specialName:`Sky Vault / Flap`,specialDesc:`Vault-launch into flight from the ground, flap to climb, ride hill thermals, and swoop-snap small prey or fish.`,specialCooldown:3.5,contestType:`roar`,contestName:`Sky Crest Display`,colors:{primary:`#848e9c`,secondary:`#dfd1ba`,belly:`#f4eee2`,accent:`#de4533`,alphaPrimary:`#4d5563`,alphaAccent:`#ff5942`,eye:`#ffd247`,pattern:`stripes`},description:`Giraffe-tall azhdarchid pterosaur with an 11.5m wingspan. Stalks beaches on folded wings, vaults into flight, rides thermals, and snatches fish and hatchlings.`,alphaNames:[`Skyreaver`,`Zephyr`,`Windcrest`,`Aerie`,`Cloudspear`],memberNames:[`Gale`,`Thermal`,`Plume`,`Skim`,`Swoop`,`Kite`,`Draft`]},{id:`titanoboa`,name:`Titanoboa`,diet:`carnivore`,category:`flyer_swimmer`,sizeClass:`Large`,difficulty:`Hard`,tier:`Swamp Leviathan`,bodyPlan:`snake_boa`,biomes:[`swamp`,`river`,`lake`],isSnake:!0,isSwimmer:!0,canSubmerge:!0,solitary:!0,herdLabel:`Territory`,maxSlope:.36,stealthMult:.35,adultMinutes:85,adultWeightKg:1350,baseHp:520,baseDamage:68,bleedPower:8,baseStamina:130,walkSpeed:5.8,runSpeed:10.6,swimSpeed:15.2,baseRadius:1.45,baseReach:4.5,baseHeight:1.15,baseLength:13.5,specialName:`Constrict`,specialDesc:`Latches and coils around prey for relentless crushing damage over time. Can stay submerged in rivers and swamps for stealth ambushes.`,specialCooldown:7.5,contestType:`shove`,contestName:`Territorial Coil Clash`,colors:{primary:`#577344`,secondary:`#a69354`,belly:`#d9cfa6`,accent:`#c9652c`,alphaPrimary:`#354a27`,alphaAccent:`#f07c32`,eye:`#f5b831`,pattern:`rosettes`},description:`Colossal 13-meter prehistoric constrictor. Slithers silently with low scent profile, ambushes from underwater, and crushes prey in lethal coils. Cannot climb steep cliffs.`,alphaNames:[`Mirecoil`,`Vipera`,`Siltking`,`Ouroboros`,`Bogfang`],memberNames:[`Slither`,`Scale`,`Reed`,`Muck`,`Coil`,`Shade`,`Sedge`]},{id:`spinosaurus`,name:`Spinosaurus`,diet:`carnivore`,category:`flyer_swimmer`,sizeClass:`Apex`,difficulty:`Hard`,tier:`River Sovereign`,bodyPlan:`biped_spino`,biomes:[`river`,`lake`,`swamp`],isSwimmer:!0,canFish:!0,adultMinutes:115,adultWeightKg:7800,baseHp:810,baseDamage:124,bleedPower:26,baseStamina:118,walkSpeed:5,runSpeed:9.8,swimSpeed:16.4,baseRadius:2.85,baseReach:5.6,baseHeight:5.2,baseLength:14.2,specialName:`River Claw Slash`,specialDesc:`Hooked forelimb slash dealing deep bleed; catches fish directly in rivers and lakes. Surges through water faster than any land apex.`,specialCooldown:6.5,contestType:`roar`,contestName:`Sail & Roar Display`,colors:{primary:`#4c7570`,secondary:`#b5a072`,belly:`#e6dec5`,accent:`#de5b33`,alphaPrimary:`#2c4d49`,alphaAccent:`#ff6f3d`,eye:`#ffc73b`,pattern:`tiger`},description:`Semi-aquatic sail-backed apex with a crocodile snout and muscular paddle tail. Slower on dry land, but dominates rivers, lakes, and swamps.`,alphaNames:[`Sailback`,`Riverking`,`Spinecrest`,`Tidebreaker`,`Mirelord`],memberNames:[`Eddy`,`Ripple`,`Shoal`,`Fin`,`Current`,`Marsh`,`Creek`]}],l=Object.fromEntries(c.map(e=>[e.id,e])),u={swamp:[`titanoboa`,`titanoboa`,`spinosaurus`,`dilophosaurus`,`parasaurolophus`],river:[`spinosaurus`,`spinosaurus`,`titanoboa`,`parasaurolophus`,`dreadnoughtus`,`quetzalcoatlus`],lake:[`spinosaurus`,`titanoboa`,`quetzalcoatlus`,`parasaurolophus`],beach:[`quetzalcoatlus`,`quetzalcoatlus`,`carnotaurus`,`ankylosaurus`,`hypsilophodon`],mountains:[`quetzalcoatlus`,`allosaurus`,`ankylosaurus`,`pachycephalosaurus`,`carnotaurus`],plains:[`argentinosaurus`,`dreadnoughtus`,`triceratops`,`stegosaurus`,`carnotaurus`,`ankylosaurus`,`tyrannosaurus`,`parasaurolophus`,`pachycephalosaurus`,`allosaurus`],jungle:[`utahraptor`,`dilophosaurus`,`hypsilophodon`,`stegosaurus`,`ankylosaurus`,`allosaurus`,`argentinosaurus`,`triceratops`]},e=[{id:`FOLLOW`,label:`Follow`,short:`FOLLOW`,desc:`Pack follows your lead closely`},{id:`STAY`,label:`Stay / Guard`,short:`STAY`,desc:`Hold position and defend area`},{id:`ATTACK`,label:`Hunt / Attack`,short:`ATTACK`,desc:`Flank and engage nearest threat or prey`},{id:`FLEE`,label:`Flee / Scatter`,short:`FLEE`,desc:`Break contact and sprint to safety`},{id:`GROUP`,label:`Group / Circle`,short:`GROUP`,desc:`Form tight defensive ring around you`}],t=[{id:`BROADCAST`,key:`1`,label:`Broadcast`,desc:`Territorial call — announces presence far away`},{id:`FRIENDLY`,key:`2`,label:`Friendly`,desc:`Greeting call — calms herd & boosts bond`},{id:`THREATEN`,key:`3`,label:`Threaten`,desc:`Intimidating snarl — warns off rivals`},{id:`HELP`,key:`4`,label:`Help`,desc:`Distress cry — rallies pack/herd to your side`}],p={low:{label:`Low`,far:260,fogDensity:.0044,vegRatio:.55,shadowMap:512,maxAi:22},medium:{label:`Medium`,far:380,fogDensity:.003,vegRatio:.78,shadowMap:1024,maxAi:28},high:{label:`High`,far:520,fogDensity:.0021,vegRatio:1,shadowMap:1024,maxAi:32},ultra:{label:`Ultra`,far:680,fogDensity:.0015,vegRatio:1,shadowMap:2048,maxAi:36}},m={low:{label:`Low`,bumpMaps:!1,godRays:!1,mist:!1,fireflies:!1,clutterRatio:.35,ambientLife:!1,maxFootprints:18,shadowMap:512,pixelRatioCap:1,swayEnabled:!1,wetSheen:!1,puddles:!1},medium:{label:`Medium`,bumpMaps:!0,godRays:!1,mist:!0,fireflies:!0,clutterRatio:.65,ambientLife:!0,maxFootprints:36,shadowMap:1024,pixelRatioCap:1.5,swayEnabled:!0,wetSheen:!0,puddles:!1},high:{label:`High`,bumpMaps:!0,godRays:!0,mist:!0,fireflies:!0,clutterRatio:1,ambientLife:!0,maxFootprints:56,shadowMap:1024,pixelRatioCap:2,swayEnabled:!0,wetSheen:!0,puddles:!0},ultra:{label:`Ultra`,bumpMaps:!0,godRays:!0,mist:!0,fireflies:!0,clutterRatio:1,ambientLife:!0,maxFootprints:84,shadowMap:2048,pixelRatioCap:2,swayEnabled:!0,wetSheen:!0,puddles:!0}},h={ocean:`Deep Ocean`,beach:`Coastal Beach`,river:`Emerald River Valley`,lake:`Emerald Lake`,swamp:`Misty Swamp`,jungle:`Lush Jungle`,plains:`Sunlit Plains`,mountains:`Jagged Mountains`},g=`primal_isle_v1_save`,_={invertY:!1,invertX:!1,swapXY:!1,moveSens:1,camSens:1,renderDistance:`high`,graphicsQuality:`high`,masterVolume:.75,sfxVolume:.85,ambientVolume:.65,showCompass:!0};function v(){return{version:`1.3.1`,options:{..._},activeDino:null,legacy:[]}}function y(e){try{return localStorage.setItem(g,JSON.stringify(e)),!0}catch{return!1}}function b(e,t){return e.options={...e.options,...t},y(e),e.options}var x=!1,S=!1,C=!1,w=new Set;function T(){return{viewportWidth:window.innerWidth,viewportHeight:window.innerHeight,isPortraitViewport:window.innerHeight>window.innerWidth,forceLandscape:x,effectiveWidth:x?window.innerHeight:window.innerWidth,effectiveHeight:x?window.innerWidth:window.innerHeight,lockAttempted:S,lockSucceeded:C}}function E(){let e=window.innerWidth,t=window.innerHeight,n=t>e,r=n!==x;x=n,document.body.classList.toggle(`pi-force-landscape`,n);let i=document.documentElement;n?(i.style.setProperty(`--pi-app-w`,`${t}px`),i.style.setProperty(`--pi-app-h`,`${e}px`)):(i.style.setProperty(`--pi-app-w`,`100vw`),i.style.setProperty(`--pi-app-h`,window.CSS&&CSS.supports(`height`,`100dvh`)?`100dvh`:`${t}px`));for(let e of w)try{e(T(),r)}catch{}}async function D(){if(S&&C)return!0;S=!0;try{let e=document.documentElement;!document.fullscreenElement&&e.requestFullscreen&&await e.requestFullscreen({navigationUI:`hide`}).catch(()=>{})}catch{}try{if(screen.orientation&&typeof screen.orientation.lock==`function`)return await screen.orientation.lock(`landscape`),C=!0,E(),!0}catch{}return E(),!1}function O(e,t){return x?{dx:t,dy:-e}:{dx:e,dy:t}}var n,r,j,M,N,P,F,ee,te,ne=1e3,I=1001,re=1002,ie=1003,L=1004,R=1005,z=1006,B=1007,ae=1008,oe=1009,se=1010,ce=1011,le=1012,ue=1013,de=1014,fe=1015,pe=1016,me=1017,he=1018,ge=1020,_e=35902,V=35899,H=1021,U=1022,ve=1023,ye=1026,be=1027,xe=1028,Se=1029,Ce=1030,we=1031,Te=1033,Ee=33776,et=33777,tt=33778,W=33779,nt=35840,rt=35841,it=35842,G=35843,at=36196,ot=37492,st=37496,ct=37488,lt=37489,ut=37490,dt=37491,ft=37808,pt=37809,mt=37810,ht=37811,gt=37812,_t=37813,vt=37814,yt=37815,bt=37816,xt=37817,St=37818,Ct=37819,wt=37820,Tt=37821,Et=36492,en=36494,tn=36495,nn=36283,rn=36284,an=36285,on=36286,sn=2300,cn=2301,ln=2302,un=2303,dn=2400,fn=2401,pn=2402,mn=3200,hn=`srgb`,gn=`srgb-linear`,_n=`linear`,vn=`srgb`,yn=7680,bn=35044,xn=2e3;function Sn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var Cn={};function wn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Tn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function En(...e){e=Tn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function er(...e){e=Tn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function tr(...e){let t=e.join(` `);t in Cn||(Cn[t]=!0,En(...e))}var nr={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},rr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ir=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ar=Math.PI/180,or=180/Math.PI;function sr(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ir[e&255]+ir[e>>8&255]+ir[e>>16&255]+ir[e>>24&255]+`-`+ir[t&255]+ir[t>>8&255]+`-`+ir[t>>16&15|64]+ir[t>>24&255]+`-`+ir[n&63|128]+ir[n>>8&255]+`-`+ir[n>>16&255]+ir[n>>24&255]+ir[r&255]+ir[r>>8&255]+ir[r>>16&255]+ir[r>>24&255]).toLowerCase()}function cr(e,t,n){return Math.max(t,Math.min(n,e))}function lr(e,t,n){return(1-n)*e+n*t}function ur(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function dr(e,t){if(t.constructor===Float32Array)return e;let n=ur(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function fr(e,t){if(t.constructor===Float32Array)return e;let n=ur(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}F=Symbol.iterator;var K=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=cr(this.x,e.x,t.x),this.y=cr(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=cr(this.x,e,t),this.y=cr(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(cr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(cr(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[F](){yield this.x,yield this.y}};n=K,n.prototype.isVector2=!0;var pr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:En(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(cr(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};ee=Symbol.iterator;var q=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=cr(this.x,e.x,t.x),this.y=cr(this.y,e.y,t.y),this.z=cr(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=cr(this.x,e,t),this.y=cr(this.y,e,t),this.z=cr(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(cr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mr.copy(this).projectOnVector(e),this.sub(mr)}reflect(e){return this.sub(mr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(cr(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[ee](){yield this.x,yield this.y,yield this.z}};r=q,r.prototype.isVector3=!0;var mr=new q,hr=new pr,gr=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return tr(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(_r.makeScale(e,t)),this}rotate(e){return tr(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(_r.makeRotation(-e)),this}translate(e,t){return tr(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(_r.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};j=gr,j.prototype.isMatrix3=!0;var _r=new gr,vr=new gr().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yr=new gr().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),br=function(){let e={enabled:!0,workingColorSpace:gn,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=xr(e.r),e.g=xr(e.g),e.b=xr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Sr(e.r),e.g=Sr(e.g),e.b=Sr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?_n:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[gn]:{primaries:t,whitePoint:r,transfer:_n,toXYZ:vr,fromXYZ:yr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:t,whitePoint:r,transfer:vn,toXYZ:vr,fromXYZ:yr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),e}();function xr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Sr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Cr,wr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Cr===void 0&&(Cr=Sn(`canvas`)),Cr.width=e.width,Cr.height=e.height;let t=Cr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Cr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Sn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=xr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(xr(t[e]/255)*255):t[e]=xr(t[e]);return{data:t,width:e.width,height:e.height}}return En(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Tr=0,Er=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tr++}),this.uuid=sr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ei(r[t].image)):e.push(ei(r[t]))}else e=ei(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ei(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?wr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(En(`Texture: Unable to serialize Texture.`),{})}var ti=0,ni=new q,ri=class e extends rr{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=I,i=I,a=z,o=ae,s=ve,c=oe,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ti++}),this.uuid=sr(),this.name=``,this.source=new Er(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gr,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ni).x}get height(){return this.source.getSize(ni).y}get depth(){return this.source.getSize(ni).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){En(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?En(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ne:e.x-=Math.floor(e.x);break;case I:e.x=e.x<0?0:1;break;case re:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ne:e.y-=Math.floor(e.y);break;case I:e.y=e.y<0?0:1;break;case re:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ri.DEFAULT_IMAGE=null,ri.DEFAULT_MAPPING=300,ri.DEFAULT_ANISOTROPY=1,te=Symbol.iterator;var ii=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=cr(this.x,e.x,t.x),this.y=cr(this.y,e.y,t.y),this.z=cr(this.z,e.z,t.z),this.w=cr(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=cr(this.x,e,t),this.y=cr(this.y,e,t),this.z=cr(this.z,e,t),this.w=cr(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(cr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[te](){yield this.x,yield this.y,yield this.z,yield this.w}};M=ii,M.prototype.isVector4=!0;var ai=class extends rr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:z,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ii(0,0,e,t),this.scissorTest=!1,this.viewport=new ii(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ri({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:z,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Er(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},oi=class extends ai{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},si=class extends ri{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ie,this.minFilter=ie,this.wrapR=I,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ci=class extends ri{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ie,this.minFilter=ie,this.wrapR=I,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},li=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ui.setFromMatrixColumn(e,0).length(),i=1/ui.setFromMatrixColumn(e,1).length(),a=1/ui.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fi,e,pi)}lookAt(e,t,n){let r=this.elements;return gi.subVectors(e,t),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),mi.crossVectors(n,gi),mi.lengthSq()===0&&(Math.abs(n.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),mi.crossVectors(n,gi)),mi.normalize(),hi.crossVectors(gi,mi),r[0]=mi.x,r[4]=hi.x,r[8]=gi.x,r[1]=mi.y,r[5]=hi.y,r[9]=gi.y,r[2]=mi.z,r[6]=hi.z,r[10]=gi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],ee=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*ee,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*ee,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*ee,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ui.set(r[0],r[1],r[2]).length(),o=ui.set(r[4],r[5],r[6]).length(),s=ui.set(r[8],r[9],r[10]).length();i<0&&(a=-a),di.copy(this);let c=1/a,l=1/o,u=1/s;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=l,di.elements[5]*=l,di.elements[6]*=l,di.elements[8]*=u,di.elements[9]*=u,di.elements[10]*=u,t.setFromRotationMatrix(di),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=xn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=xn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};N=li,N.prototype.isMatrix4=!0;var ui=new q,di=new li,fi=new q(0,0,0),pi=new q(1,1,1),mi=new q,hi=new q,gi=new q,_i=new li,vi=new pr,yi=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(cr(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-cr(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(cr(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-cr(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(cr(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-cr(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:En(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _i.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_i,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vi.setFromEuler(this),this.setFromQuaternion(vi,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER=`XYZ`;var bi=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},xi=0,Si=new q,Ci=new pr,wi=new li,Ti=new q,Ei=new q,ea=new q,ta=new pr,na=new q(1,0,0),ra=new q(0,1,0),ia=new q(0,0,1),aa={type:`added`},oa={type:`removed`},sa={type:`childadded`,child:null},ca={type:`childremoved`,child:null},la=class e extends rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xi++}),this.uuid=sr(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new q,n=new yi,r=new pr,i=new q(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new li},normalMatrix:{value:new gr}}),this.matrix=new li,this.matrixWorld=new li,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ci.setFromAxisAngle(e,t),this.quaternion.multiply(Ci),this}rotateOnWorldAxis(e,t){return Ci.setFromAxisAngle(e,t),this.quaternion.premultiply(Ci),this}rotateX(e){return this.rotateOnAxis(na,e)}rotateY(e){return this.rotateOnAxis(ra,e)}rotateZ(e){return this.rotateOnAxis(ia,e)}translateOnAxis(e,t){return Si.copy(e).applyQuaternion(this.quaternion),this.position.add(Si.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(na,e)}translateY(e){return this.translateOnAxis(ra,e)}translateZ(e){return this.translateOnAxis(ia,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ti.copy(e):Ti.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ei.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Ei,Ti,this.up):wi.lookAt(Ti,Ei,this.up),this.quaternion.setFromRotationMatrix(wi),r&&(wi.extractRotation(r.matrixWorld),Ci.setFromRotationMatrix(wi),this.quaternion.premultiply(Ci.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?er(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(aa),sa.child=e,this.dispatchEvent(sa),sa.child=null):er(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(oa),ca.child=e,this.dispatchEvent(ca),ca.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(aa),sa.child=e,this.dispatchEvent(sa),sa.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ei,e,ea),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ei,ta,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};la.DEFAULT_UP=new q(0,1,0),la.DEFAULT_MATRIX_AUTO_UPDATE=!0,la.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var J=class extends la{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ua={type:`move`},da=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new J,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new J,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new J,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ua)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new J;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fa={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},pa={h:0,s:0,l:0},ma={h:0,s:0,l:0};function ha(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Y=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,br.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=br.workingColorSpace){return this.r=e,this.g=t,this.b=n,br.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=br.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=cr(t,0,1),n=cr(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ha(i,r,e+1/3),this.g=ha(i,r,e),this.b=ha(i,r,e-1/3)}return br.colorSpaceToWorking(this,r),this}setStyle(e,t=hn){function n(t){t!==void 0&&parseFloat(t)<1&&En(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:En(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);En(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let n=fa[e.toLowerCase()];return n===void 0?En(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}copyLinearToSRGB(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return br.workingToColorSpace(ga.copy(this),e),Math.round(cr(ga.r*255,0,255))*65536+Math.round(cr(ga.g*255,0,255))*256+Math.round(cr(ga.b*255,0,255))}getHexString(e=hn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=br.workingColorSpace){br.workingToColorSpace(ga.copy(this),t);let n=ga.r,r=ga.g,i=ga.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=br.workingColorSpace){return br.workingToColorSpace(ga.copy(this),t),e.r=ga.r,e.g=ga.g,e.b=ga.b,e}getStyle(e=hn){br.workingToColorSpace(ga.copy(this),e);let t=ga.r,n=ga.g,r=ga.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(pa),this.setHSL(pa.h+e,pa.s+t,pa.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pa),e.getHSL(ma);let n=lr(pa.h,ma.h,t),r=lr(pa.s,ma.s,t),i=lr(pa.l,ma.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ga=new Y;Y.NAMES=fa;var _a=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new Y(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},va=class extends la{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ya=new q,ba=new q,xa=new q,Sa=new q,Ca=new q,wa=new q,Ta=new q,Ea=new q,eo=new q,to=new q,no=new ii,ro=new ii,io=new ii,ao=class e{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ya.subVectors(e,t),r.cross(ya);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ya.subVectors(r,t),ba.subVectors(n,t),xa.subVectors(e,t);let a=ya.dot(ya),o=ya.dot(ba),s=ya.dot(xa),c=ba.dot(ba),l=ba.dot(xa),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Sa)!==null&&Sa.x>=0&&Sa.y>=0&&Sa.x+Sa.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Sa)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Sa.x),s.addScaledVector(a,Sa.y),s.addScaledVector(o,Sa.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return no.setScalar(0),ro.setScalar(0),io.setScalar(0),no.fromBufferAttribute(e,t),ro.fromBufferAttribute(e,n),io.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(no,i.x),a.addScaledVector(ro,i.y),a.addScaledVector(io,i.z),a}static isFrontFacing(e,t,n,r){return ya.subVectors(n,t),ba.subVectors(e,t),ya.cross(ba).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ya.subVectors(this.c,this.b),ba.subVectors(this.a,this.b),ya.cross(ba).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ca.subVectors(r,n),wa.subVectors(i,n),Ea.subVectors(e,n);let s=Ca.dot(Ea),c=wa.dot(Ea);if(s<=0&&c<=0)return t.copy(n);eo.subVectors(e,r);let l=Ca.dot(eo),u=wa.dot(eo);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ca,a);to.subVectors(e,i);let f=Ca.dot(to),p=wa.dot(to);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(wa,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ta.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ta,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ca,a).addScaledVector(wa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},oo=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(co.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(co.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=co.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,co):co.fromBufferAttribute(r,t),co.applyMatrix4(e.matrixWorld),this.expandByPoint(co);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),lo.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),lo.copy(e.boundingBox)),lo.applyMatrix4(e.matrixWorld),this.union(lo)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,co),co.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_o),vo.subVectors(this.max,_o),uo.subVectors(e.a,_o),fo.subVectors(e.b,_o),po.subVectors(e.c,_o),mo.subVectors(fo,uo),ho.subVectors(po,fo),go.subVectors(uo,po);let t=[0,-mo.z,mo.y,0,-ho.z,ho.y,0,-go.z,go.y,mo.z,0,-mo.x,ho.z,0,-ho.x,go.z,0,-go.x,-mo.y,mo.x,0,-ho.y,ho.x,0,-go.y,go.x,0];return!xo(t,uo,fo,po,vo)||(t=[1,0,0,0,1,0,0,0,1],!xo(t,uo,fo,po,vo))?!1:(yo.crossVectors(mo,ho),t=[yo.x,yo.y,yo.z],xo(t,uo,fo,po,vo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,co).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(co).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(so[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),so[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),so[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),so[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),so[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),so[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),so[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),so[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(so)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},so=[new q,new q,new q,new q,new q,new q,new q,new q],co=new q,lo=new oo,uo=new q,fo=new q,po=new q,mo=new q,ho=new q,go=new q,_o=new q,vo=new q,yo=new q,bo=new q;function xo(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){bo.fromArray(e,a);let o=i.x*Math.abs(bo.x)+i.y*Math.abs(bo.y)+i.z*Math.abs(bo.z),s=t.dot(bo),c=n.dot(bo),l=r.dot(bo);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var So=new q,Co=new K,wo=0,To=class extends rr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=bn,this.updateRanges=[],this.gpuType=fe,this.version=0,this._normalizationScale=e===void 0?void 0:ur(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.applyMatrix3(e),this.setXY(t,Co.x,Co.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)So.fromBufferAttribute(this,t),So.applyMatrix3(e),this.setXYZ(t,So.x,So.y,So.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)So.fromBufferAttribute(this,t),So.applyMatrix4(e),this.setXYZ(t,So.x,So.y,So.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)So.fromBufferAttribute(this,t),So.applyNormalMatrix(e),this.setXYZ(t,So.x,So.y,So.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)So.fromBufferAttribute(this,t),So.transformDirection(e),this.setXYZ(t,So.x,So.y,So.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?dr(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?fr(e,this.array):Math.round(e*t)}},Eo=class extends To{constructor(e,t,n){super(new Uint16Array(e),t,n)}},es=class extends To{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ts=class extends To{constructor(e,t,n){super(new Float32Array(e),t,n)}},ns=new oo,rs=new q,is=new q,as=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ns.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rs.subVectors(e,this.center);let t=rs.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(rs,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(is.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rs.copy(e.center).add(is)),this.expandByPoint(rs.copy(e.center).sub(is)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},os=0,ss=new li,cs=new la,ls=new q,us=new oo,ds=new oo,fs=new q,ps=class e extends rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:os++}),this.uuid=sr(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?es:Eo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new gr().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ss.makeRotationFromQuaternion(e),this.applyMatrix4(ss),this}rotateX(e){return ss.makeRotationX(e),this.applyMatrix4(ss),this}rotateY(e){return ss.makeRotationY(e),this.applyMatrix4(ss),this}rotateZ(e){return ss.makeRotationZ(e),this.applyMatrix4(ss),this}translate(e,t,n){return ss.makeTranslation(e,t,n),this.applyMatrix4(ss),this}scale(e,t,n){return ss.makeScale(e,t,n),this.applyMatrix4(ss),this}lookAt(e){return cs.lookAt(e),cs.updateMatrix(),this.applyMatrix4(cs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ts(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&En(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)er(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];us.setFromBufferAttribute(n),this.morphTargetsRelative?(fs.addVectors(this.boundingBox.min,us.min),this.boundingBox.expandByPoint(fs),fs.addVectors(this.boundingBox.max,us.max),this.boundingBox.expandByPoint(fs)):(this.boundingBox.expandByPoint(us.min),this.boundingBox.expandByPoint(us.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&er(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)er(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new q,1/0);else if(e){let n=this.boundingSphere.center;if(us.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ds.setFromBufferAttribute(n),this.morphTargetsRelative?(fs.addVectors(us.min,ds.min),us.expandByPoint(fs),fs.addVectors(us.max,ds.max),us.expandByPoint(fs)):(us.expandByPoint(ds.min),us.expandByPoint(ds.max))}us.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)fs.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(fs));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)fs.fromBufferAttribute(a,t),o&&(ls.fromBufferAttribute(e,t),fs.add(ls)),r=Math.max(r,n.distanceToSquared(fs))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&er(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){er(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new To(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new q,s[e]=new q;let l=new q,u=new q,d=new q,f=new K,p=new K,m=new K,h=new q,g=new q;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new q,b=new q,x=new q,S=new q;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new To(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new q,i=new q,a=new q,o=new q,s=new q,c=new q,l=new q,u=new q;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fs.fromBufferAttribute(e,t),fs.normalize(),e.setXYZ(t,fs.x,fs.y,fs.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new To(a,r,i)}if(this.index===null)return En(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ms=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=bn,this.updateRanges=[],this.version=0,this.uuid=sr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hs(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hs(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function hs(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=sr()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var gs=new q,_s=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:ur(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)gs.fromBufferAttribute(this,t),gs.applyMatrix4(e),this.setXYZ(t,gs.x,gs.y,gs.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gs.fromBufferAttribute(this,t),gs.applyNormalMatrix(e),this.setXYZ(t,gs.x,gs.y,gs.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gs.fromBufferAttribute(this,t),gs.transformDirection(e),this.setXYZ(t,gs.x,gs.y,gs.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){wn(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new To(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){wn(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?dr(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?fr(e,this.data.array):Math.round(e*t)}},vs=new q,ys=new q,bs=new gr,xs=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=vs.subVectors(n,t).cross(ys.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(vs),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bs.getNormalMatrix(e),r=this.coplanarPoint(vs).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ss=0,Cs=class extends rr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ss++}),this.uuid=sr(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Y(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yn,this.stencilZFail=yn,this.stencilZPass=yn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){En(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?En(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Y().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new xs().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new K().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new K().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ws=class extends Cs{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new Y(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ts,Es=new q,ec=new q,tc=new q,nc=new K,rc=new K,ic=new li,ac=new q,oc=new q,sc=new q,cc=new K,lc=new K,uc=new K,dc=class extends la{constructor(e=new ws){if(super(),this.isSprite=!0,this.type=`Sprite`,Ts===void 0){Ts=new ps;let e=new ms(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Ts.setIndex([0,1,2,0,2,3]),Ts.setAttribute(`position`,new _s(e,3,0,!1)),Ts.setAttribute(`uv`,new _s(e,2,3,!1))}this.geometry=Ts,this.material=e,this.center=new K(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&er(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ec.setFromMatrixScale(this.matrixWorld),ic.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),tc.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ec.multiplyScalar(-tc.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;fc(ac.set(-.5,-.5,0),tc,a,ec,r,i),fc(oc.set(.5,-.5,0),tc,a,ec,r,i),fc(sc.set(.5,.5,0),tc,a,ec,r,i),cc.set(0,0),lc.set(1,0),uc.set(1,1);let o=e.ray.intersectTriangle(ac,oc,sc,!1,Es);if(o===null&&(fc(oc.set(-.5,.5,0),tc,a,ec,r,i),lc.set(0,1),(o=e.ray.intersectTriangle(ac,sc,oc,!1,Es))===null))return;let s=e.ray.origin.distanceTo(Es);s<e.near||s>e.far||t.push({distance:s,point:Es.clone(),uv:ao.getInterpolation(Es,ac,oc,sc,cc,lc,uc,new K),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function fc(e,t,n,r,i,a){nc.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?rc.copy(nc):(rc.x=a*nc.x-i*nc.y,rc.y=i*nc.x+a*nc.y),e.copy(t),e.x+=rc.x,e.y+=rc.y,e.applyMatrix4(ic)}var pc=new q,mc=new q,hc=new q,gc=new q,_c=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pc)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pc.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pc.copy(this.origin).addScaledVector(this.direction,t),pc.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){mc.copy(e).add(t).multiplyScalar(.5),hc.copy(t).sub(e).normalize(),gc.copy(this.origin).sub(mc);let i=e.distanceTo(t)*.5,a=-this.direction.dot(hc),o=gc.dot(this.direction),s=-gc.dot(hc),c=gc.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(mc).addScaledVector(hc,d),f}intersectSphere(e,t){if(e.radius<0)return null;pc.subVectors(e.center,this.origin);let n=pc.dot(this.direction),r=pc.dot(pc)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,pc)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,ee=1/w,te=T-P*D,ne=E-F*D,I=O-P*A,re=k-F*A,ie=j-P*N,L=M-F*N,R=ie*re-L*I,z=te*L-ne*ie,B=I*ne-re*te;if(r){if(R<0||z<0||B<0)return null}else if((R<0||z<0||B<0)&&(R>0||z>0||B>0))return null;let ae=R+z+B;if(ae===0)return null;let oe=ee*(R*D+z*A+B*N);return(ae>0?oe<0:oe>0)?null:this.at(oe/ae,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vc=class extends Cs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yc=new li,bc=new _c,xc=new as,Sc=new q,Cc=new q,wc=new q,Tc=new q,Ec=new q,el=new q,tl=new q,nl=new q,rl=class extends la{constructor(e=new ps,t=new vc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){el.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Ec.fromBufferAttribute(s,e),a?el.addScaledVector(Ec,r):el.addScaledVector(Ec.sub(t),r))}t.add(el)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xc.copy(n.boundingSphere),xc.applyMatrix4(i),bc.copy(e.ray).recast(e.near),xc.containsPoint(bc.origin)===!1&&(bc.intersectSphere(xc,Sc)===null||bc.origin.distanceToSquared(Sc)>(e.far-e.near)**2)||(yc.copy(i).invert(),bc.copy(e.ray).applyMatrix4(yc),(n.boundingBox===null||bc.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,bc)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=il(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=il(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=il(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=il(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function il(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Cc),e.getVertexPosition(c,wc),e.getVertexPosition(l,Tc);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;nl.copy(s),nl.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(nl);return c<n.near||c>n.far?null:{distance:c,point:nl.clone(),object:e}}(e,t,n,r,Cc,wc,Tc,tl);if(u){let e=new q;ao.getBarycoord(tl,Cc,wc,Tc,e),i&&(u.uv=ao.getInterpolatedAttribute(i,s,c,l,e,new K)),a&&(u.uv1=ao.getInterpolatedAttribute(a,s,c,l,e,new K)),o&&(u.normal=ao.getInterpolatedAttribute(o,s,c,l,e,new q),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new q,materialIndex:0};ao.getNormal(Cc,wc,Tc,t.normal),u.face=t,u.barycoord=e}return u}var al=class extends ri{constructor(e=null,t=1,n=1,r,i,a,o,s,c=ie,l=ie,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ol=class extends To{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sl=new li,cl=new li,ll=[],ul=new oo,dl=new li,fl=new rl,pl=new as,ml=class extends rl{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ol(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,dl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oo),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sl),ul.copy(e.boundingBox).applyMatrix4(sl),this.boundingBox.union(ul)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new as),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sl),pl.copy(e.boundingSphere).applyMatrix4(sl),this.boundingSphere.union(pl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(fl.geometry=this.geometry,fl.material=this.material,fl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pl.copy(this.boundingSphere),pl.applyMatrix4(n),e.ray.intersectsSphere(pl)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,sl),cl.multiplyMatrices(n,sl),fl.matrixWorld=cl,fl.raycast(e,ll);for(let e=0,n=ll.length;e<n;e++){let n=ll[e];n.instanceId=i,n.object=this,t.push(n)}ll.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ol(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new al(new Float32Array(r*this.count),r,this.count,xe,fe));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hl=new as,gl=new K(.5,.5),_l=new q,vl=class{constructor(e=new xs,t=new xs,n=new xs,r=new xs,i=new xs,a=new xs){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hl)}intersectsSprite(e){return hl.center.set(0,0,0),hl.radius=.7071067811865476+gl.distanceTo(e.center),hl.applyMatrix4(e.matrixWorld),this.intersectsSphere(hl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(_l.x=r.normal.x>0?e.max.x:e.min.x,_l.y=r.normal.y>0?e.max.y:e.min.y,_l.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(_l)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yl=new li,bl=class e{constructor(){this.coordinateSystem=xn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];yl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new vl),n[e].setFromProjectionMatrix(yl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new vl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},xl=class extends Cs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Sl=new q,Cl=new q,wl=new li,Tl=new _c,El=new as,eu=new q,tu=new q,nu=class extends la{constructor(e=new ps,t=new xl){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Sl.fromBufferAttribute(t,e-1),Cl.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Sl.distanceTo(Cl);e.setAttribute(`lineDistance`,new ts(n,1))}else En(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),El.copy(n.boundingSphere),El.applyMatrix4(r),El.radius+=i,e.ray.intersectsSphere(El)===!1)return;wl.copy(r).invert(),Tl.copy(e.ray).applyMatrix4(wl);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=ru(this,e,Tl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=ru(this,e,Tl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=ru(this,e,Tl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=ru(this,e,Tl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ru(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Sl.fromBufferAttribute(s,i),Cl.fromBufferAttribute(s,a),n.distanceSqToSegment(Sl,Cl,eu,tu)>r)return;eu.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(eu);if(!(c<t.near||c>t.far))return{distance:c,point:tu.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var iu=new q,au=new q,ou=class extends nu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)iu.fromBufferAttribute(t,e),au.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+iu.distanceTo(au);e.setAttribute(`lineDistance`,new ts(n,1))}else En(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},su=class extends Cs{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new Y(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},cu=new li,lu=new _c,uu=new as,du=new q,fu=class extends la{constructor(e=new ps,t=new su){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uu.copy(n.boundingSphere),uu.applyMatrix4(r),uu.radius+=i,e.ray.intersectsSphere(uu)===!1)return;cu.copy(r).invert(),lu.copy(e.ray).applyMatrix4(cu);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);du.fromBufferAttribute(l,n),pu(du,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)du.fromBufferAttribute(l,a),pu(du,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function pu(e,t,n,r,i,a,o){let s=lu.distanceSqToPoint(e);if(s<n){let n=new q;lu.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var mu=class extends ri{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hu=class extends ri{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},gu=class extends ri{constructor(e,t,n=de,r,i,a,o=ie,s=ie,c,l=ye,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},_u=class extends gu{constructor(e,t=de,n=301,r,i,a=ie,o=ie,s,c=ye){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},vu=class extends ri{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},yu=class e extends ps{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ts(c,3)),this.setAttribute(`normal`,new ts(l,3)),this.setAttribute(`uv`,new ts(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new q;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},bu=class e extends ps{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new q,g=new q;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new ts(o,3)),this.setAttribute(`normal`,new ts(s,3)),this.setAttribute(`uv`,new ts(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},xu=class e extends ps{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new q,l=new K;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new ts(a,3)),this.setAttribute(`normal`,new ts(o,3)),this.setAttribute(`uv`,new ts(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Su=class e extends ps{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new q,_=new q,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new ts(u,3)),this.setAttribute(`normal`,new ts(d,3)),this.setAttribute(`uv`,new ts(f,2));function _(n){let i=p,a=new K,m=new q,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Cu=class e extends Su{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wu=class e extends ps{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new q,r=new q,i=new q;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new q;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new q;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new q,t=new q,n=new q,r=new q,o=new K,s=new K,c=new K;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new ts(i,3)),this.setAttribute(`normal`,new ts(i.slice(),3)),this.setAttribute(`uv`,new ts(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Tu=class e extends wu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Eu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){En(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new K:new q);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new q,r=[],i=[],a=[],o=new q,s=new li;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new q)}i[0]=new q,a[0]=new q;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(cr(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(cr(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ed=class extends Eu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new K){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},td=class extends ed{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function nd(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var rd=new q,id=new q,ad=new nd,od=new nd,sd=new nd,cd=class extends Eu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new q){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(id.subVectors(n[0],n[1]).add(n[0]),s=id);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(rd.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=rd),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ad.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),od.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),sd.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(ad.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),od.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),sd.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(ad.calc(o),od.calc(o),sd.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new q().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ld(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ud(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function dd(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var fd=class extends Eu{constructor(e=new K,t=new K,n=new K,r=new K){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new K){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(dd(e,n.x,r.x,i.x,a.x),dd(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pd=class extends Eu{constructor(e=new q,t=new q,n=new q,r=new q){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new q){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(dd(e,n.x,r.x,i.x,a.x),dd(e,n.y,r.y,i.y,a.y),dd(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},md=class extends Eu{constructor(e=new K,t=new K){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new K){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hd=class extends Eu{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new q){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gd=class extends Eu{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=this.v0,r=this.v1,i=this.v2;return t.set(ud(e,n.x,r.x,i.x),ud(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_d=class extends Eu{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=this.v0,r=this.v1,i=this.v2;return t.set(ud(e,n.x,r.x,i.x),ud(e,n.y,r.y,i.y),ud(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vd=class extends Eu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new K){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(ld(a,o.x,s.x,c.x,l.x),ld(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this}},yd=Object.freeze({__proto__:null,ArcCurve:td,CatmullRomCurve3:cd,CubicBezierCurve:fd,CubicBezierCurve3:pd,EllipseCurve:ed,LineCurve:md,LineCurve3:hd,QuadraticBezierCurve:gd,QuadraticBezierCurve3:_d,SplineCurve:vd}),bd=class extends Eu{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new yd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new yd[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},xd=class extends bd{constructor(e){super(),this.type=`Path`,this.currentPoint=new K,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new md(this.currentPoint.clone(),new K(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new gd(this.currentPoint.clone(),new K(e,t),new K(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new fd(this.currentPoint.clone(),new K(e,t),new K(n,r),new K(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new vd([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new ed(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Sd=class extends xd{constructor(e){super(e),this.uuid=sr(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new xd().fromJSON(n))}return this}};function Cd(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=wd(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=wd(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(lf(o))}i.sort(af);for(let e=0;e<i.length;e++)n=of(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Ed(a,o,n,s,c,l,0),o}function wd(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=bf(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=bf(i/r|0,e[i],e[i+1],a);return a&&mf(a,a.next)&&(xf(a),a=a.next),a}function Td(e,t){if(!e)return e;t||(t=e);let n=e,r;do if(r=!1,!n.steiner&&(mf(n,n.next)||pf(n.prev,n,n.next)===0)){if(xf(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Ed(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=cf(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?tf(e,r,i,a):ef(e))t.push(c.i,e.i,l.i),xf(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=nf(Td(e),t),Ed(e,t,n,r,i,a,2)):o===2&&rf(e,t,n,r,i,a):Ed(Td(e),t,n,r,i,a,1);break}}}function ef(e){let t=e.prev,n=e.next;if(pf(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&df(r,o,i,s,a,c,p.x,p.y)&&pf(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function tf(e,t,n,r){let i=e.prev,a=e.next;if(pf(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=cf(f,p,t,n,r),_=cf(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&df(o,l,s,u,c,d,v.x,v.y)&&pf(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&df(o,l,s,u,c,d,y.x,y.y)&&pf(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&df(o,l,s,u,c,d,v.x,v.y)&&pf(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&df(o,l,s,u,c,d,y.x,y.y)&&pf(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function nf(e,t){let n=e;do{let r=n.prev,i=n.next.next;!mf(r,i)&&hf(r,n,n.next,i)&&vf(r,i)&&vf(i,r)&&(t.push(r.i,n.i,i.i),xf(n),xf(n.next),n=e=i),n=n.next}while(n!==e);return Td(n)}function rf(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&ff(o,e)){let s=yf(o,e);o=Td(o,o.next),s=Td(s,s.next),Ed(o,t,n,r,i,a,0),Ed(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function af(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function of(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(mf(e,n))return n;do{if(mf(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&uf(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);vf(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&sf(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=yf(n,e);return Td(r,r.next),Td(n,n.next)}function sf(e,t){return pf(e.prev,e,t.prev)<0&&pf(t.next,e,e.next)<0}function cf(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function lf(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function uf(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function df(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&uf(e,t,n,r,i,a,o,s)}function ff(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&hf(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(vf(e,t)&&vf(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(pf(e.prev,e,t.prev)||pf(e,t.prev,t))||mf(e,t)&&pf(e.prev,e,e.next)>0&&pf(t.prev,t,t.next)>0)}function pf(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function mf(e,t){return e.x===t.x&&e.y===t.y}function hf(e,t,n,r){let i=_f(pf(e,t,n)),a=_f(pf(e,t,r)),o=_f(pf(n,r,e)),s=_f(pf(n,r,t));return!!(i!==a&&o!==s||i===0&&gf(e,n,t)||a===0&&gf(e,r,t)||o===0&&gf(n,e,r)||s===0&&gf(n,t,r))}function gf(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function _f(e){return e>0?1:e<0?-1:0}function vf(e,t){return pf(e.prev,e,e.next)<0?pf(e,t,e.next)>=0&&pf(e,e.prev,t)>=0:pf(e,t,e.prev)<0||pf(e,e.next,t)<0}function yf(e,t){let n=Sf(e.i,e.x,e.y),r=Sf(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function bf(e,t,n,r){let i=Sf(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function xf(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Sf(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var Cf=class{static triangulate(e,t,n=2){return Cd(e,t,n)}},wf=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Tf(e),Ef(n,e);let a=e.length;t.forEach(Tf);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Ef(n,t[e]);let o=Cf.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Tf(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Ef(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var ep=class e extends ps{constructor(e=new Sd([new K(.5,.5),new K(-.5,.5),new K(-.5,-.5),new K(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new ts(r,3)),this.setAttribute(`uv`,new ts(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?tp:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new q,b=new q,x=new q}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!wf.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];wf.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||er(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new K(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new K(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let F;if(p===0)F=wf.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);I(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);I(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=wf.triangulateShape(e,t)}let ee=F.length,te=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],te):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),I(x.x,x.y,x.z)):I(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],te):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),I(x.x,x.y,x.z)):I(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);I(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?I(i.x,i.y+g[s-1].y,g[s-1].x+n):I(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<ee;e++){let n=F[e];re(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<ee;e++){let n=F[e];re(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ee;e++){let t=F[e];re(t[2],t[1],t[0])}for(let e=0;e<ee;e++){let t=F[e];re(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ne(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ne(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ne(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ie(t+r+n,t+i+n,t+i+a,t+r+a)}}}function I(e,t,n){a.push(e),a.push(t),a.push(n)}function re(e,t,i){L(e),L(t),L(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);R(o[0]),R(o[1]),R(o[2])}function ie(e,t,i,a){L(e),L(t),L(a),L(t),L(i),L(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);R(s[0]),R(s[1]),R(s[3]),R(s[1]),R(s[2]),R(s[3])}function L(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function R(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new yd[i.type]().fromJSON(i)),new e(r,t.options)}},tp={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new K(a,o),new K(s,c),new K(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new K(o,1-c),new K(l,1-d),new K(f,1-m),new K(h,1-_)]:[new K(s,1-c),new K(u,1-d),new K(p,1-m),new K(g,1-_)]}},np=class e extends wu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},rp=class e extends ps{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ts(p,3)),this.setAttribute(`normal`,new ts(m,3)),this.setAttribute(`uv`,new ts(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ip=class e extends ps{constructor(e=new Sd([new K(0,.5),new K(-.5,-.5),new K(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new ts(r,3)),this.setAttribute(`normal`,new ts(i,3)),this.setAttribute(`uv`,new ts(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;wf.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];wf.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=wf.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},ap=class e extends ps{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new q,d=new q,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ts(p,3)),this.setAttribute(`normal`,new ts(m,3)),this.setAttribute(`uv`,new ts(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},op=class e extends ps{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new q,f=new q,p=new q;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new ts(c,3)),this.setAttribute(`normal`,new ts(l,3)),this.setAttribute(`uv`,new ts(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function sp(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(lp(i))i.isRenderTargetTexture?(En(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(lp(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function cp(e){let t={};for(let n=0;n<e.length;n++){let r=sp(e[n]);for(let e in r)t[e]=r[e]}return t}function lp(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function up(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:br.workingColorSpace}var dp={clone:sp,merge:cp},fp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mp=class extends Cs{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fp,this.fragmentShader=pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sp(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Y().setHex(r.value);break;case`v2`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ii().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new gr().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new li().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},hp=class extends mp{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},gp=class extends Cs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Y(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_p=class extends Cs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=mn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vp=class extends Cs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function yp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function bp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var xp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Sp=class extends xp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dn,endingEnd:dn}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case fn:i=e,o=2*t-n;break;case pn:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case fn:a=e,s=2*n-t;break;case pn:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Cp=class extends xp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},wp=class extends xp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Tp=class extends xp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=tm(n,t,g,y,r);i[p]=Ep(x,o,_,b,m)}return i}};function Ep(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function em(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function tm(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Ep(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=em(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var nm=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=yp(t,this.TimeBufferType),this.values=yp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yp(e.times,Array),values:yp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),bp(e.settings)&&(n.settings={inTangents:yp(e.settings.inTangents,Array),outTangents:yp(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Tp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case sn:t=this.InterpolantFactoryMethodDiscrete;break;case cn:t=this.InterpolantFactoryMethodLinear;break;case ln:t=this.InterpolantFactoryMethodSmooth;break;case un:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return En(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sn;case this.InterpolantFactoryMethodLinear:return cn;case this.InterpolantFactoryMethodSmooth:return ln;case this.InterpolantFactoryMethodBezier:return un}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;bp(this.settings)&&(rm(this.settings.inTangents,e),rm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;bp(this.settings)&&(im(this.settings.inTangents,e),im(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(er(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(er(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){er(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){er(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){er(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ln,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,bp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function rm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function im(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}nm.prototype.ValueTypeName=``,nm.prototype.TimeBufferType=Float32Array,nm.prototype.ValueBufferType=Float32Array,nm.prototype.DefaultInterpolation=cn;var am=class extends nm{constructor(e,t,n){super(e,t,n)}};am.prototype.ValueTypeName=`bool`,am.prototype.ValueBufferType=Array,am.prototype.DefaultInterpolation=sn,am.prototype.InterpolantFactoryMethodLinear=void 0,am.prototype.InterpolantFactoryMethodSmooth=void 0;var om=class extends nm{constructor(e,t,n,r){super(e,t,n,r)}};om.prototype.ValueTypeName=`color`;var sm=class extends nm{constructor(e,t,n,r){super(e,t,n,r)}};sm.prototype.ValueTypeName=`number`;var cm=class extends xp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)pr.slerpFlat(i,0,a,c-o,a,c,s);return i}},lm=class extends nm{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new cm(this.times,this.values,this.getValueSize(),e)}};lm.prototype.ValueTypeName=`quaternion`,lm.prototype.InterpolantFactoryMethodSmooth=void 0;var um=class extends nm{constructor(e,t,n){super(e,t,n)}};um.prototype.ValueTypeName=`string`,um.prototype.ValueBufferType=Array,um.prototype.DefaultInterpolation=sn,um.prototype.InterpolantFactoryMethodLinear=void 0,um.prototype.InterpolantFactoryMethodSmooth=void 0;var dm=class extends nm{constructor(e,t,n,r){super(e,t,n,r)}};dm.prototype.ValueTypeName=`vector`;var fm=class extends la{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Y(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},pm=class extends fm{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(la.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Y(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},mm=new li,hm=new q,gm=new q,_m=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new K(512,512),this.mapType=oe,this.map=null,this.mapPass=null,this.matrix=new li,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vl,this._frameExtents=new K(1,1),this._viewportCount=1,this._viewports=[new ii(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;hm.setFromMatrixPosition(e.matrixWorld),t.position.copy(hm),gm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){mm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(mm,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(mm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vm=new q,ym=new pr,bm=new q,xm=class extends la{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new li,this.projectionMatrix=new li,this.projectionMatrixInverse=new li,this.coordinateSystem=xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vm,ym,bm),bm.x===1&&bm.y===1&&bm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vm,ym,bm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(vm,ym,bm),bm.x===1&&bm.y===1&&bm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vm,ym,bm.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Sm=new q,Cm=new K,wm=new K,Tm=class extends xm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=or*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ar*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return or*2*Math.atan(Math.tan(ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Sm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Sm.x,Sm.y).multiplyScalar(-e/Sm.z),Sm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Sm.x,Sm.y).multiplyScalar(-e/Sm.z)}getViewSize(e,t){return this.getViewBounds(e,Cm,wm),t.subVectors(wm,Cm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ar*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Em=class extends xm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},eh=class extends _m{constructor(){super(new Em(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},th=class extends fm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(la.DEFAULT_UP),this.updateMatrix(),this.target=new la,this.shadow=new eh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},nh=-90,rh=1,ih=class extends la{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Tm(nh,rh,e,t);r.layers=this.layers,this.add(r);let i=new Tm(nh,rh,e,t);i.layers=this.layers,this.add(i);let a=new Tm(nh,rh,e,t);a.layers=this.layers,this.add(a);let o=new Tm(nh,rh,e,t);o.layers=this.layers,this.add(o);let s=new Tm(nh,rh,e,t);s.layers=this.layers,this.add(s);let c=new Tm(nh,rh,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ah=class extends Tm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},oh=RegExp(`[\\[\\]\\.:\\/]`,`g`),sh=`[^\\[\\]\\.:\\/]`,ch=`((?:WC+[\\/:])*)`.replace(`WC`,sh),lh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,sh),uh=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,sh),dh=RegExp(`^`+ch+`([^\\[\\]:\\/]+)?`+lh+uh+`$`),fh=[`material`,`materials`,`bones`,`map`],ph=class{constructor(e,t,n){let r=n||mh.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mh=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(oh,``)}static parseTrackName(e){let t=dh.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);fh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){En(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){er(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){er(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){er(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){er(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){er(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){er(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){er(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){er(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){er(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){er(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function hh(e,t,n,r){let i=function(e){switch(e){case oe:case se:return{byteLength:1,components:1};case le:case ce:case pe:return{byteLength:2,components:1};case me:case he:return{byteLength:2,components:4};case de:case ue:case fe:return{byteLength:4,components:1};case _e:case V:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case H:return e*t;case xe:case Se:return e*t/i.components*i.byteLength;case Ce:case we:return e*t*2/i.components*i.byteLength;case U:return e*t*3/i.components*i.byteLength;case ve:case Te:return e*t*4/i.components*i.byteLength;case Ee:case et:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case tt:case W:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case rt:case G:return Math.max(e,16)*Math.max(t,8)/4;case nt:case it:return Math.max(e,8)*Math.max(t,8)/2;case at:case ot:case ct:case lt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case st:case ut:case dt:case ft:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pt:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case mt:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ht:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case gt:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _t:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case vt:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case yt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case bt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case St:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ct:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case wt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Tt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Et:case en:case tn:return Math.ceil(e/4)*Math.ceil(t/4)*16;case nn:case rn:return Math.ceil(e/4)*Math.ceil(t/4)*8;case an:case on:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}mh.Composite=ph,mh.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},mh.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},mh.prototype.GetterByBindingType=[mh.prototype._getValue_direct,mh.prototype._getValue_array,mh.prototype._getValue_arrayElement,mh.prototype._getValue_toArray],mh.prototype.SetterByBindingTypeAndVersioning=[[mh.prototype._setValue_direct,mh.prototype._setValue_direct_setNeedsUpdate,mh.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mh.prototype._setValue_array,mh.prototype._setValue_array_setNeedsUpdate,mh.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mh.prototype._setValue_arrayElement,mh.prototype._setValue_arrayElement_setNeedsUpdate,mh.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mh.prototype._setValue_fromArray,mh.prototype._setValue_fromArray_setNeedsUpdate,mh.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],P=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},P.prototype.isMatrix2=!0,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?En(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function gh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function _h(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var vh={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},X={common:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new gr},alphaMap:{value:null},alphaMapTransform:{value:new gr},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gr}},envmap:{envMap:{value:null},envMapRotation:{value:new gr},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gr}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gr}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gr},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gr},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gr},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gr}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gr}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gr}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Y(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gr},alphaTest:{value:0},uvTransform:{value:new gr}},sprite:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gr},alphaMap:{value:null},alphaMapTransform:{value:new gr},alphaTest:{value:0}}},yh={basic:{uniforms:cp([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:vh.meshbasic_vert,fragmentShader:vh.meshbasic_frag},lambert:{uniforms:cp([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new Y(0)},envMapIntensity:{value:1}}]),vertexShader:vh.meshlambert_vert,fragmentShader:vh.meshlambert_frag},phong:{uniforms:cp([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new Y(0)},specular:{value:new Y(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vh.meshphong_vert,fragmentShader:vh.meshphong_frag},standard:{uniforms:cp([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new Y(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vh.meshphysical_vert,fragmentShader:vh.meshphysical_frag},toon:{uniforms:cp([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new Y(0)}}]),vertexShader:vh.meshtoon_vert,fragmentShader:vh.meshtoon_frag},matcap:{uniforms:cp([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:vh.meshmatcap_vert,fragmentShader:vh.meshmatcap_frag},points:{uniforms:cp([X.points,X.fog]),vertexShader:vh.points_vert,fragmentShader:vh.points_frag},dashed:{uniforms:cp([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vh.linedashed_vert,fragmentShader:vh.linedashed_frag},depth:{uniforms:cp([X.common,X.displacementmap]),vertexShader:vh.depth_vert,fragmentShader:vh.depth_frag},normal:{uniforms:cp([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:vh.meshnormal_vert,fragmentShader:vh.meshnormal_frag},sprite:{uniforms:cp([X.sprite,X.fog]),vertexShader:vh.sprite_vert,fragmentShader:vh.sprite_frag},background:{uniforms:{uvTransform:{value:new gr},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vh.background_vert,fragmentShader:vh.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gr}},vertexShader:vh.backgroundCube_vert,fragmentShader:vh.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vh.cube_vert,fragmentShader:vh.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vh.equirect_vert,fragmentShader:vh.equirect_frag},distance:{uniforms:cp([X.common,X.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vh.distance_vert,fragmentShader:vh.distance_frag},shadow:{uniforms:cp([X.lights,X.fog,{color:{value:new Y(0)},opacity:{value:1}}]),vertexShader:vh.shadow_vert,fragmentShader:vh.shadow_frag}};yh.physical={uniforms:cp([yh.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gr},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gr},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gr},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new gr},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gr},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gr},sheen:{value:0},sheenColor:{value:new Y(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gr},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gr},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gr},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gr},attenuationDistance:{value:0},attenuationColor:{value:new Y(0)},specularColor:{value:new Y(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gr},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gr},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gr}}]),vertexShader:vh.meshphysical_vert,fragmentShader:vh.meshphysical_frag};var bh={r:0,b:0,g:0},xh=new li,Sh=new gr;Sh.set(-1,0,0,0,1,0,0,0,1);function Ch(e,t,n,r,i,a){let o=new Y(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(bh,up(e)),n.buffers.color.setClear(bh.r,bh.g,bh.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new rl(new yu(1,1,1),new mp({name:`BackgroundCubeMaterial`,uniforms:sp(yh.backgroundCube.uniforms),vertexShader:yh.backgroundCube.vertexShader,fragmentShader:yh.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(xh.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Sh),l.material.toneMapped=br.getTransfer(i.colorSpace)!==vn,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new rl(new rp(2,2),new mp({name:`BackgroundMaterial`,uniforms:sp(yh.background.uniforms),vertexShader:yh.background.vertexShader,fragmentShader:yh.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=br.getTransfer(i.colorSpace)!==vn,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function wh(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function Th(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Eh(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(En(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&En(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&En(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function eg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new xs,s=new gr,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var tg=class extends oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new mu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new yu(5,5,5),i=new mp({name:`CubemapFromEquirect`,uniforms:sp(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new rl(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=z),new ih(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ng=256,rg=3,ig=20,ag=256,og=16,sg=3,cg=new q,lg=new Y,ug=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ih(1,10,null),this._boxMesh=new rl(new yu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=cg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(lg));let h=new ih(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ng,function(e){return 2**Math.floor(Math.log(e)/Math.LN2)}(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ng:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=dg(e,!1,!1),n=Math.log2(e)-rg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=dg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=mg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=fg(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ag}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=fg(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:og}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/og);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-sg)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ag*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=fg(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ig}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function dg(e,t,n){return new tg(e,{minFilter:ae,generateMipmaps:t,type:pe,colorSpace:gn,depthBuffer:n})}function fg(e,t,n){return new mp({name:e,uniforms:t,vertexShader:vh.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function pg(){return fg(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function mg(){return fg(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function hg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new ug(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new ug(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new tg(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function gg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&tr(`WebGLRenderer: `+e+` extension not supported.`),t}}}function _g(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?es:Eo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function vg(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function yg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:er(`WebGLInfo: Unknown draw mode:`,r)}}}}function bg(e,t,n){let r=new WeakMap,i=new ii;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new si(h,p,m,u);g.type=fe,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new K(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function xg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Sg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Cg(e,t,n,r,i,a){let o=new oi(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ps;u.setAttribute(`position`,new ts([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ts([0,2,0,0,2,0],2));let d=new hp({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new rl(u,d),p=new Em(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new oi(t,n,{type:pe,depthBuffer:!1,stencilBuffer:!1}),c=new oi(t,n,{type:pe,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new gu(t,n),a===!0&&(l.format=be,l.type=ge)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},br.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Sg[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var wg=new ri,Tg=new gu(1,1),Eg=new _u(1),e_=new si,t_=new ci,n_=new mu,r_=[],i_=[],a_=new Float32Array(16),o_=new Float32Array(9),s_=new Float32Array(4);function c_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=r_[i];if(a===void 0&&(a=new Float32Array(i),r_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function l_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function u_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function d_(e,t){let n=i_[t];n===void 0&&(n=new Int32Array(t),i_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function f_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function p_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(l_(n,t))return;e.uniform2fv(this.addr,t),u_(n,t)}}function m_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(l_(n,t))return;e.uniform3fv(this.addr,t),u_(n,t)}}function h_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(l_(n,t))return;e.uniform4fv(this.addr,t),u_(n,t)}}function g_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(l_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),u_(n,t)}else{if(l_(n,r))return;s_.set(r),e.uniformMatrix2fv(this.addr,!1,s_),u_(n,r)}}function __(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(l_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),u_(n,t)}else{if(l_(n,r))return;o_.set(r),e.uniformMatrix3fv(this.addr,!1,o_),u_(n,r)}}function v_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(l_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),u_(n,t)}else{if(l_(n,r))return;a_.set(r),e.uniformMatrix4fv(this.addr,!1,a_),u_(n,r)}}function y_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function b_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(l_(n,t))return;e.uniform2iv(this.addr,t),u_(n,t)}}function x_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(l_(n,t))return;e.uniform3iv(this.addr,t),u_(n,t)}}function S_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(l_(n,t))return;e.uniform4iv(this.addr,t),u_(n,t)}}function C_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function w_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(l_(n,t))return;e.uniform2uiv(this.addr,t),u_(n,t)}}function T_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(l_(n,t))return;e.uniform3uiv(this.addr,t),u_(n,t)}}function E_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(l_(n,t))return;e.uniform4uiv(this.addr,t),u_(n,t)}}function e1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function t1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?e1(Tg):wg,n.setTexture2D(t||a,i)}function n1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||t_,i)}function r1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?e1(Eg):n_,n.setTextureCube(t||a,i)}function i1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||e_,i)}function a1(e,t){e.uniform1fv(this.addr,t)}function o1(e,t){let n=c_(t,this.size,2);e.uniform2fv(this.addr,n)}function s1(e,t){let n=c_(t,this.size,3);e.uniform3fv(this.addr,n)}function c1(e,t){let n=c_(t,this.size,4);e.uniform4fv(this.addr,n)}function l1(e,t){let n=c_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function u1(e,t){let n=c_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function d1(e,t){let n=c_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function f1(e,t){e.uniform1iv(this.addr,t)}function p1(e,t){e.uniform2iv(this.addr,t)}function m1(e,t){e.uniform3iv(this.addr,t)}function h1(e,t){e.uniform4iv(this.addr,t)}function g1(e,t){e.uniform1uiv(this.addr,t)}function _1(e,t){e.uniform2uiv(this.addr,t)}function v1(e,t){e.uniform3uiv(this.addr,t)}function y1(e,t){e.uniform4uiv(this.addr,t)}function b1(e,t,n){let r=this.cache,i=t.length,a=d_(n,i),o;l_(r,a)||(e.uniform1iv(this.addr,a),u_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?e1(Tg):wg;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function x1(e,t,n){let r=this.cache,i=t.length,a=d_(n,i);l_(r,a)||(e.uniform1iv(this.addr,a),u_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||t_,a[e])}function S1(e,t,n){let r=this.cache,i=t.length,a=d_(n,i),o;l_(r,a)||(e.uniform1iv(this.addr,a),u_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?e1(Eg):n_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function C1(e,t,n){let r=this.cache,i=t.length,a=d_(n,i);l_(r,a)||(e.uniform1iv(this.addr,a),u_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||e_,a[e])}var w1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return f_;case 35664:return p_;case 35665:return m_;case 35666:return h_;case 35674:return g_;case 35675:return __;case 35676:return v_;case 5124:case 35670:return y_;case 35667:case 35671:return b_;case 35668:case 35672:return x_;case 35669:case 35673:return S_;case 5125:return C_;case 36294:return w_;case 36295:return T_;case 36296:return E_;case 35678:case 36198:case 36298:case 36306:case 35682:return t1;case 35679:case 36299:case 36307:return n1;case 35680:case 36300:case 36308:case 36293:return r1;case 36289:case 36303:case 36311:case 36292:return i1}}(t.type)}},T1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return a1;case 35664:return o1;case 35665:return s1;case 35666:return c1;case 35674:return l1;case 35675:return u1;case 35676:return d1;case 5124:case 35670:return f1;case 35667:case 35671:return p1;case 35668:case 35672:return m1;case 35669:case 35673:return h1;case 5125:return g1;case 36294:return _1;case 36295:return v1;case 36296:return y1;case 35678:case 36198:case 36298:case 36306:case 35682:return b1;case 35679:case 36299:case 36307:return x1;case 35680:case 36300:case 36308:case 36293:return S1;case 36289:case 36303:case 36311:case 36292:return C1}}(t.type)}},E1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},e0=/(\w+)(\])?(\[|\.)?/g;function t0(e,t){e.seq.push(t),e.map[t.id]=t}function n0(e,t,n){let r=e.name,i=r.length;for(e0.lastIndex=0;;){let a=e0.exec(r),o=e0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){t0(n,l===void 0?new w1(s,e,t):new T1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new E1(s),t0(n,e)),n=e}}}var r0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);n0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function i0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var a0=37297,o0=0,s0=new gr;function c0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var l0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},u0=new q;function d0(e){return e!==``}function f0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function p0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var m0=/^[ \t]*#include +<([\w\d./]+)>/gm;function h0(e){return e.replace(m0,g0)}function g0(e,t){let n=vh[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return h0(n)}var _0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function v0(e){return e.replace(_0,y0)}function y0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function b0(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var x0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},S0={302:`ENVMAP_MODE_REFRACTION`},C0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function w0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return x0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:S0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:C0[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(d0).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(d0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(d0).join(`
`)).length>0&&(g+=`
`)):(h=[b0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(d0).join(`
`),g=[b0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:vh.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=l0[t];return n===void 0?(En(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,vh.colorspace_pars_fragment,function(e,t){let n=function(e){br._getMatrix(s0,br.workingColorSpace,e);let t=`mat3( ${s0.elements.map(e=>e.toFixed(4))} )`;switch(br.getTransfer(e)){case _n:return[t,`LinearTransferOETF`];case vn:return[t,`sRGBTransferOETF`];default:return En(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(br.getLuminanceCoefficients(u0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${u0.x.toFixed(4)}, ${u0.y.toFixed(4)}, ${u0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(d0).join(`
`)),o=h0(o),o=f0(o,n),o=p0(o,n),s=h0(s),s=f0(s,n),s=p0(s,n),o=v0(o),s=v0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=i0(i,i.VERTEX_SHADER,v),x=i0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=c0(i,b,`vertex`),n=c0(i,x,`fragment`);er(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):En(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new r0(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,a0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=o0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var T0=0,E0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ev(e),t.set(e,n)),n}},ev=class{constructor(e){this.id=T0++,this.code=e,this.usedTimes=0}};function tv(e,t,n,r,i,a){let o=new bi,s=new E0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&En(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=yh[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,ee=!!i.matcap,te=!!x,ne=te&&x.isPMREMTexture===!0,I=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,L=!!i.normalMap,R=!!i.displacementMap,z=!!i.emissiveMap,B=!!i.metalnessMap,ae=!!i.roughnessMap,oe=i.anisotropy>0,se=i.clearcoat>0,ce=i.diffuseRoughness>0,le=i.dispersion>0,ue=i.retroreflectivity>0,de=i.iridescence>0,fe=i.sheen>0,pe=i.transmission>0,me=oe&&!!i.anisotropyMap,he=se&&!!i.clearcoatMap,ge=se&&!!i.clearcoatNormalMap,_e=se&&!!i.clearcoatRoughnessMap,V=ce&&!!i.diffuseRoughnessMap,H=de&&!!i.iridescenceMap,U=de&&!!i.iridescenceThicknessMap,ve=fe&&!!i.sheenColorMap,ye=fe&&!!i.sheenRoughnessMap,be=!!i.specularMap,xe=!!i.specularColorMap,Se=!!i.specularIntensityMap,Ce=pe&&!!i.transmissionMap,we=pe&&!!i.thicknessMap,Te=!!i.gradientMap,Ee=!!i.alphaMap,et=i.alphaTest>0,tt=!!i.alphaHash,W=!!i.extensions,nt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(nt=e.toneMapping);let rt=ne?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,it={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:br.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:ee,envMap:te,envMapMode:te&&x.mapping,envMapPMREM:ne,envMapMaxLod:ne?rt.length-1:null,envMapSize:ne?rt[0].width:null,aoMap:I,lightMap:re,bumpMap:ie,normalMap:L,displacementMap:R,emissiveMap:z,normalMapObjectSpace:L&&i.normalMapType===1,normalMapTangentSpace:L&&i.normalMapType===0,packedNormalMap:L&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:B,roughnessMap:ae,anisotropy:oe,anisotropyMap:me,clearcoat:se,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:_e,diffuseRoughness:ce,diffuseRoughnessMap:V,dispersion:le,retroreflection:ue,iridescence:de,iridescenceMap:H,iridescenceThicknessMap:U,sheen:fe,sheenColorMap:ve,sheenRoughnessMap:ye,specularMap:be,specularColorMap:xe,specularIntensityMap:Se,transmission:pe,transmissionMap:Ce,thicknessMap:we,gradientMap:Te,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ee,alphaTest:et,alphaHash:tt,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:I&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:L&&p(i.normalMap.channel),displacementMapUv:R&&p(i.displacementMap.channel),emissiveMapUv:z&&p(i.emissiveMap.channel),metalnessMapUv:B&&p(i.metalnessMap.channel),roughnessMapUv:ae&&p(i.roughnessMap.channel),anisotropyMapUv:me&&p(i.anisotropyMap.channel),clearcoatMapUv:he&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ge&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:V&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:H&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:U&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:ye&&p(i.sheenRoughnessMap.channel),specularMapUv:be&&p(i.specularMap.channel),specularColorMapUv:xe&&p(i.specularColorMap.channel),specularIntensityMapUv:Se&&p(i.specularIntensityMap.channel),transmissionMapUv:Ce&&p(i.transmissionMap.channel),thicknessMapUv:we&&p(i.thicknessMap.channel),alphaMapUv:Ee&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(L||oe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||Ee),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&L===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:nt,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&br.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:z&&i.emissiveMap.isVideoTexture===!0&&br.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:W&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(W&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return it.vertexUv1s=c.has(1),it.vertexUv2s=c.has(2),it.vertexUv3s=c.has(3),c.clear(),it},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapPMREM),n.push(t.envMapMaxLod),n.push(t.envMapSize),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.diffuseRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.numSunLights),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numSunLightShadows),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.numLightProbeGrids),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),n.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),n.push(o.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=yh[t];n=dp.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new w0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function nv(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function rv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function iv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function av(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||rv),r.length>1&&r.sort(t||iv),i.length>1&&i.sort(t||iv)}}}function ov(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new av,e.set(t,[i])):n>=r.length?(i=new av,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function sv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new q,color:new Y};break;case`SpotLight`:n={position:new q,direction:new q,color:new Y,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new q,color:new Y,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new q,skyColor:new Y,groundColor:new Y};break;case`RectAreaLight`:n={color:new Y,position:new q,halfWidth:new q,halfHeight:new q}}return e[t.id]=n,n}}}var cv=0;function lv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function uv(e){let t=new sv,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new q);let i=new q,a=new li,o=new li;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(lv);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=cv++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function dv(e){let t=new uv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function fv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new dv(e),t.set(n,[a])):r>=i.length?(a=new dv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var pv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,hv=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],gv=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],_v=new li,vv=new q,yv=new q;function bv(e,t,n){let r=new vl,i=new K,a=new K,o=new ii,s=new _p,c=new vp,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new mp({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K},radius:{value:4}},vertexShader:pv,fragmentShader:mv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new ps;m.setAttribute(`position`,new To(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new rl(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(En(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){En(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){En(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new oi(i.x,i.y,{format:Ce,type:pe,minFilter:z,magFilter:z,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new gu(i.x,i.y,fe),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ye,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ie,d.map.depthTexture.magFilter=ie}else l.isPointLight?(d.map=new tg(i.x),d.map.depthTexture=new _u(i.x,de)):(d.map=new oi(i.x,i.y),d.map.depthTexture=new gu(i.x,i.y,de)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ye,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=z,d.map.depthTexture.magFilter=z):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ie,d.map.depthTexture.magFilter=ie);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),vv.setFromMatrixPosition(l.matrixWorld),e.position.copy(vv),yv.copy(e.position),yv.add(hv[t]),e.up.copy(gv[t]),e.lookAt(yv),e.updateMatrixWorld(),n.makeTranslation(-vv.x,-vv.y,-vv.z),_v.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(_v,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new oi(i.x,i.y,{format:Ce,type:pe}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function xv(e,t){let n=new function(){let t=!1,n=new ii,r=null,i=new ii(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ie(e.DEPTH_TEST):L(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=nr[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ie(e.STENCIL_TEST):L(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),te=new ii().fromArray(F),ne=new ii().fromArray(ee);function I(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let re={};re[e.TEXTURE_2D]=I(e.TEXTURE_2D,e.TEXTURE_2D,1),re[e.TEXTURE_CUBE_MAP]=I(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[e.TEXTURE_2D_ARRAY]=I(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),re[e.TEXTURE_3D]=I(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ie(e.DEPTH_TEST),r.setFunc(3),ae(!1),oe(1),ie(e.CULL_FACE),B(0);function ie(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function L(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let R={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};R[103]=e.MIN,R[104]=e.MAX;let z={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function B(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(L(e.BLEND),p=!1);else if(p===!1&&(ie(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:er(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:er(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:er(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:er(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a=a||n,o=o||r,s=s||i,(n!==h||a!==v)&&(e.blendEquationSeparate(R[n],R[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(z[r],z[i],z[o],z[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ae(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function oe(t){t===0?L(e.CULL_FACE):(ie(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function se(t,n,i){t?(ie(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):L(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ie,disable:L,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:B,setMaterial:function(t,a){t.side===2?L(e.CULL_FACE):ie(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ae(o),t.blending===1&&t.transparent===!1?B(0):B(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ie(e.SAMPLE_ALPHA_TO_COVERAGE):L(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ae,setCullFace:oe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:se,setScissorTest:function(t){t?ie(e.SCISSOR_TEST):L(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||re[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){er(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){er(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){er(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){er(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){er(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){er(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){er(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){er(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){er(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){er(`WebGLState:`,e)}},scissor:function(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))},viewport:function(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,te.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function Sv(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new K,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Sn(`canvas`)}function v(e,t,n){let r=1,i=V(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),En(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&En(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];En(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||En(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?_n:br.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,En(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let M=0;function N(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)En(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)En(`WebGLRenderer: Texture marked for update but image is incomplete`);else{le(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function P(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=se(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=br.getPrimaries(br.workingColorSpace),r=o.colorSpace===``?null:br.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=_e(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(oe(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===be,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?En(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=V(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let F={[ne]:e.REPEAT,[I]:e.CLAMP_TO_EDGE,[re]:e.MIRRORED_REPEAT},ee={[ie]:e.NEAREST,[L]:e.NEAREST_MIPMAP_NEAREST,[R]:e.NEAREST_MIPMAP_LINEAR,[z]:e.LINEAR,[B]:e.LINEAR_MIPMAP_NEAREST,[ae]:e.LINEAR_MIPMAP_LINEAR},te={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function oe(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&En(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,F[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,F[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,F[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ee[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ee[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,te[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function se(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ce(e,t,n){return Math.floor(Math.floor(e/n)/t)}function le(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=se(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=br.getPrimaries(br.workingColorSpace),r=o.colorSpace===``?null:br.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=_e(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);oe(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===be,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ce(n.start,r.width,4),c=ce(t.start,r.width,4);n.start<=i+1&&a===c&&ce(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=hh(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else En(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?En(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=hh(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=V(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=V(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ue(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ge(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,he(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function de(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ge(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);ge(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function fe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?P(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=he(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ge(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ge(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function pe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)fe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?fe(i.__webglFramebuffer[0],t,0):fe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),de(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),de(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let me=[];function he(e){return Math.min(i.maxSamples,e.samples)}function ge(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function _e(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(br.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&En(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):er(`WebGLTextures: Unsupported texture color space:`,n)),t}function V(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=M;return e>=i.maxTextures&&En(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=P,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ue(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&pe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ge(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=he(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),de(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),oe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ue(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ue(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),oe(c,a),ue(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),oe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ue(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ue(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&pe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ge(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(me.length=0,me.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&me.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,me))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ge,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function Cv(e,t){return{convert:function(n,r=``){let i,a=br.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var wv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ev=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new vu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mp({vertexShader:wv,fragmentShader:Tv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rl(new rp(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ey=class extends rr{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Ev,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new K,C=null,w=null,T=new Tm;T.viewport=new ii;let E=new Tm;E.viewport=new ii;let D=[T,E],O=new ah,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ee.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new da,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new da,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new da,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&En(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&En(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?be:ye,a=_.stencil?ge:de);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new oi(d.textureWidth,d.textureHeight,{format:ve,type:oe,depthTexture:new gu(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new oi(f.framebufferWidth,f.framebufferHeight,{format:ve,type:oe,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ee.setContext(r),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=or*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let F=null,ee=new gh;ee.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Tm,o.layers.enable(n),o.viewport=new ii,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new vu,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}F&&F(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){F=e},this.dispose=function(){}}},ty=new li,ny=new gr;ny.set(-1,0,0,0,1,0,0,0,1);function ry(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ty.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ny),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,up(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function iy(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?En(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):En(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var ay=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),oy=null,sy=class{constructor(e={}){let{canvas:t=function(){let e=Sn(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=oe}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Te,we,Se]),g=new Set([oe,de,le,ge,me,he]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=hn;let j=0,M=0,N=null,P=-1,F=null,ee=new ii,te=new ii,ne=null,re=new Y(0),ie=0,L=t.width,R=t.height,B=1,se=null,ce=null,ue=new ii(0,0,L,R),fe=new ii(0,0,L,R),_e=!1,V=new vl,H=new bl,U=!1,ve=!1,ye=new li,be=new q,xe=new ii,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function tt(){return N===null?B:1}let W=n;function nt(e,n){return t.getContext(e,n)}let rt,it,G,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,en,!1),t.addEventListener(`webglcontextrestored`,tn,!1),t.addEventListener(`webglcontextcreationerror`,nn,!1),W===null){let t=`webgl2`;if((W=nt(t,e))===null)throw nt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Tt()}catch(e){throw t.removeEventListener(`webglcontextlost`,en,!1),t.removeEventListener(`webglcontextrestored`,tn,!1),t.removeEventListener(`webglcontextcreationerror`,nn,!1),er(`WebGLRenderer: `+e.message),e}function Tt(){rt=new gg(W),rt.init(),St=new Cv(W,rt),it=new Eh(W,rt,e,St),G=new xv(W,rt),it.reversedDepthBuffer&&d&&G.buffers.depth.setReversed(!0),O=W.createFramebuffer(),k=W.createFramebuffer(),A=W.createFramebuffer(),at=new yg(W),ot=new nv,st=new Sv(W,rt,G,ot,it,St,at),ct=new hg(T),lt=new _h(W),Ct=new wh(W,lt),ut=new _g(W,lt,at,Ct),dt=new xg(W,ut,lt,Ct,at),yt=new bg(W,it,st),gt=new eg(ot),ft=new tv(T,ct,rt,it,Ct,gt),pt=new ry(T,ot),mt=new ov,ht=new fv(rt),vt=new Ch(T,ct,G,dt,p,s),_t=new bv(T,dt,it),wt=new iy(W,at,it,G),bt=new Th(W,rt,at),xt=new vg(W,rt,at),at.programs=ft.programs,T.capabilities=it,T.extensions=rt,T.properties=ot,T.renderLists=mt,T.shadowMap=_t,T.state=G,T.info=at}m!==1009&&(w=new Cg(m,t.width,t.height,o,r,i));let Et=new ey(T,W);function en(e){e.preventDefault(),wn(`WebGLRenderer: Context Lost.`),E=!0}function tn(){wn(`WebGLRenderer: Context Restored.`),E=!1;let e=at.autoReset,t=_t.enabled,n=_t.autoUpdate,r=_t.needsUpdate,i=_t.type;Tt(),at.autoReset=e,_t.enabled=t,_t.autoUpdate=n,_t.needsUpdate=r,_t.type=i}function nn(e){er(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function rn(e){let t=e.target;t.removeEventListener(`dispose`,rn),function(e){(function(e){let t=ot.get(e).programs;t!==void 0&&(t.forEach(function(e){ft.releaseProgram(e)}),e.isShaderMaterial&&ft.releaseShaderCache(e))})(e),ot.remove(e)}(t)}function an(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),U===!0&&gt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,_n(e,t,r),e.side=0,e.needsUpdate=!0,_n(e,t,r),e.side=2):_n(e,t,r)}this.xr=Et,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let e=rt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=rt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(e){e!==void 0&&(B=e,this.setSize(L,R,!1))},this.getSize=function(e){return e.set(L,R)},this.setSize=function(e,n,r=!0){Et.isPresenting?En(`WebGLRenderer: Can't change size while VR device is presenting.`):(L=e,R=n,t.width=Math.floor(e*B),t.height=Math.floor(n*B),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(L*B,R*B).floor()},this.setDrawingBufferSize=function(e,n,r){L=e,R=n,B=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)er(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){En(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ee)},this.getViewport=function(e){return e.copy(ue)},this.setViewport=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),G.viewport(ee.copy(ue).multiplyScalar(tt()).round())},this.getScissor=function(e){return e.copy(fe)},this.setScissor=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),G.scissor(te.copy(fe).multiplyScalar(tt()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(e){G.setScissorTest(_e=e)},this.setOpaqueSort=function(e){se=e},this.setTransparentSort=function(e){ce=e},this.getClearColor=function(e){return e.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor(...arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=vt.getClearColor(),r=vt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,W.clearBufferuiv(W.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,W.clearBufferiv(W.COLOR,0,v))}else r|=W.COLOR_BUFFER_BIT}t&&(r|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&W.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,en,!1),t.removeEventListener(`webglcontextrestored`,tn,!1),t.removeEventListener(`webglcontextcreationerror`,nn,!1),vt.dispose(),mt.dispose(),ht.dispose(),st.dispose(),ot.dispose(),ct.dispose(),dt.dispose(),ut.dispose(),Ct.dispose(),wt.dispose(),ft.dispose(),Et.dispose(),Et.removeEventListener(`sessionstart`,sn),Et.removeEventListener(`sessionend`,cn),ln.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ee);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=Ee),st.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:br.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ct.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=ot.get(r),b=x.state.lights;if(U===!0&&(ve===!0||e!==F)){let t=e===F&&r.id===P;gt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==gt.numPlanes||v.numIntersection!==gt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===gn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=ot.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=_n(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):_n(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(G.useProgram(w.program)&&(k=O=E=!0),r.id!==P&&(P=r.id,O=!0),E||F!==e){G.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(W,`projectionMatrix`,e.projectionMatrix),A.setValue(W,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(W,be.setFromMatrixPosition(e.matrixWorld)),it.logarithmicDepthBuffer&&A.setValue(W,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(W,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(W,`sunShadowMap`,b.state.sunShadowMap,st),b.state.directionalShadowMap.length>0&&A.setValue(W,`directionalShadowMap`,b.state.directionalShadowMap,st),b.state.spotShadowMap.length>0&&A.setValue(W,`spotShadowMap`,b.state.spotShadowMap,st),b.state.pointShadowMap.length>0&&A.setValue(W,`pointShadowMap`,b.state.pointShadowMap,st)),i.isSkinnedMesh){A.setOptional(W,i,`bindMatrix`),A.setOptional(W,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(W,`boneTexture`,e.boneTexture,st))}i.isBatchedMesh&&(A.setOptional(W,i,`batchingTexture`),A.setValue(W,`batchingTexture`,i._matricesTexture,st),A.setOptional(W,i,`batchingIdTexture`),A.setValue(W,`batchingIdTexture`,i._indirectTexture,st),A.setOptional(W,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(W,`batchingColorTexture`,i._colorsTexture,st));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&yt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(W,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(oy===null&&(oy=new al(ay,16,16,Ce,pe),oy.name=`DFG_LUT`,oy.minFilter=z,oy.magFilter=z,oy.wrapS=I,oy.wrapT=I,oy.generateMipmaps=!1,oy.needsUpdate=!0),oy)),O){if(A.setValue(W,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&pt.refreshFogUniforms(j,a),pt.refreshMaterialUniforms(j,r,B,R,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}r0.upload(W,vn(v),j,st)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(r0.upload(W,vn(v),j,st),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(W,`center`,i.center),A.setValue(W,`modelViewMatrix`,i.modelViewMatrix),A.setValue(W,`normalMatrix`,i.normalMatrix),A.setValue(W,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];wt.update(n,w),wt.bind(n,w)}}return w}(e,t,n,r,i);G.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ut.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ct.setup(i,r,s,n,c);let h,g=bt;if(c!==null&&(h=lt.get(c),(g=xt).setIndex(h)),i.isMesh)r.wireframe===!0?(G.setLineWidth(r.wireframeLinewidth*tt()),g.setMode(W.LINES)):g.setMode(W.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),G.setLineWidth(e*tt()),i.isLineSegments?g.setMode(W.LINES):i.isLineLoop?g.setMode(W.LINE_LOOP):g.setMode(W.LINE_STRIP)}else i.isPoints?g.setMode(W.POINTS):i.isSprite&&g.setMode(W.TRIANGLES);if(i.isBatchedMesh){if(rt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?lt.get(c).bytesPerElement:1,o=ot.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(W,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=ht.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ve=this.localClippingEnabled,(U=gt.init(this.clippingPlanes,ve))===!0&&gt.setGlobalState(this.clippingPlanes,t),D!==null&&_t.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];an(o,n,t,e),r.add(o)}else an(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=ot.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}rt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let on=null;function sn(){ln.stop()}function cn(){ln.start()}let ln=new gh;function un(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?H:V;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&xe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ye);let i=dt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,xe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?H:V;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=dt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),xe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),xe.copy(e.boundingSphere.center)),xe.applyMatrix4(e.matrixWorld).applyMatrix4(ye)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,xe.z,s,t)}}else a.visible&&b.push(e,i,a,n,xe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)un(i[e],t,n,r)}function dn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),U===!0&&gt.setGlobalState(T.clippingPlanes,n),r&&G.viewport(ee.copy(r)),i.length>0&&pn(i,t,n),a.length>0&&pn(a,t,n),o.length>0&&pn(o,t,n),G.buffers.depth.setTest(!0),G.buffers.depth.setMask(!0),G.buffers.color.setMask(!0),G.setPolygonOffset(!1)}function fn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=rt.has(`EXT_color_buffer_half_float`)||rt.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new oi(1,1,{generateMipmaps:!0,type:e?pe:oe,minFilter:ae,samples:Math.max(4,it.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:br.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ee;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(re),(ie=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),et&&vt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),U===!0&&gt.setGlobalState(T.clippingPlanes,r),pn(e,n,r),st.updateMultisampleRenderTarget(a),st.updateRenderTargetMipmap(a),rt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,mn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(st.updateMultisampleRenderTarget(a),st.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(re,ie),d!==void 0&&(r.viewport=d),T.toneMapping=u}function pn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&mn(o,t,n,s,l,c)}}function mn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function gn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function _n(e,t,n){t.isScene!==!0&&(t=Ee);let r=ot.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=ft.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=ft.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ct.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,rn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return yn(e,s),d}else s.uniforms=ft.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=ft.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=gt.uniform),yn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=gn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function vn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=r0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function yn(e,t){let n=ot.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function bn(e){let t=ot.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=it.textureFormatReadable(e.format),t.__typeReadable=it.textureTypeReadable(e.type)),t}ln.setAnimationLoop(function(e){on&&on(e)}),typeof self<`u`&&ln.setContext(self),this.setAnimationLoop=function(e){on=e,Et.setAnimationLoop(e),e===null?ln.stop():ln.start()},Et.addEventListener(`sessionstart`,sn),Et.addEventListener(`sessionend`,cn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){er(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=Et.enabled===!0&&Et.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(t),t=Et.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=ht.get(e,C.length),x.init(t),x.state.textureUnits=st.getTextureUnits(),C.push(x),ye.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?H.setFromArrayCamera(t):V.setFromProjectionMatrix(ye,xn,t.reversedDepth),ve=this.localClippingEnabled,U=gt.init(this.clippingPlanes,ve),b=mt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,Et.enabled===!0&&Et.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&un(e,t,-1/0,T.sortObjects)}un(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(se,ce),(et=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1)&&vt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),U===!0&&gt.beginShadows();let i=x.state.shadowsArray;if(_t.render(i,e,t),U===!0&&gt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)fn(n,r,e,i[t]);et&&vt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];dn(b,e,n,n.viewport)}}else r.length>0&&fn(n,r,e,t),et&&vt.render(e),dn(b,e,t)}N!==null&&M===0&&(st.updateMultisampleRenderTarget(N),st.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Ct.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],st.setTextureUnits(x.state.textureUnits),U===!0&&gt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=ot.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),ot.get(e.texture).__webglTexture=t,ot.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=ot.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=ot.get(e);if(o.__useDefaultFramebuffer!==void 0){G.bindFramebuffer(W.FRAMEBUFFER,o.__webglFramebuffer),ee.copy(e.viewport),te.copy(e.scissor),ne=e.scissorTest,G.viewport(ee),G.scissor(te),G.setScissorTest(ne),P=-1;return}if(o.__webglFramebuffer===void 0)st.setupRenderTarget(e);else if(o.__hasExternalTextures)st.rebindTextures(e,ot.get(e.texture).__webglTexture,ot.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&ot.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);st.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=ot.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&st.useMultisampledRTT(e)===!1?ot.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ee.copy(e.viewport),te.copy(e.scissor),ne=e.scissorTest}else ee.copy(ue).multiplyScalar(B).floor(),te.copy(fe).multiplyScalar(B).floor(),ne=_e;if(n!==0&&(r=O),G.bindFramebuffer(W.FRAMEBUFFER,r)&&G.drawBuffers(e,r),G.viewport(ee),G.scissor(te),G.setScissorTest(ne),i){let r=ot.get(e.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=ot.get(e.textures[r]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=ot.get(e.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,t.__webglTexture,n)}P=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){er(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=ot.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){G.bindFramebuffer(W.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+s);let u=bn(o);if(u.__formatReadable===!1){er(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){er(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&W.readPixels(t,n,r,i,St.convert(c),St.convert(l),a)}finally{let e=N===null?null:ot.get(N).__webglFramebuffer;G.bindFramebuffer(W.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=ot.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){G.bindFramebuffer(W.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+s);let d=bn(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,f),W.bufferData(W.PIXEL_PACK_BUFFER,a.byteLength,W.STREAM_READ),W.readPixels(t,n,r,i,St.convert(l),St.convert(u),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let p=N===null?null:ot.get(N).__webglFramebuffer;G.bindFramebuffer(W.FRAMEBUFFER,p);let m=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(W,m,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,f),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,a),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(f),W.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;st.setTexture2D(e,0),W.copyTexSubImage2D(W.TEXTURE_2D,n,0,0,o,s,i,a),G.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=St.convert(t.format),_=St.convert(t.type),v;t.isData3DTexture?(st.setTexture3D(t,0),v=W.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(st.setTexture2DArray(t,0),v=W.TEXTURE_2D_ARRAY):(st.setTexture2D(t,0),v=W.TEXTURE_2D),G.activeTexture(W.TEXTURE0),G.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,t.flipY),G.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),G.pixelStorei(W.UNPACK_ALIGNMENT,t.unpackAlignment);let y=G.getParameter(W.UNPACK_ROW_LENGTH),b=G.getParameter(W.UNPACK_IMAGE_HEIGHT),x=G.getParameter(W.UNPACK_SKIP_PIXELS),S=G.getParameter(W.UNPACK_SKIP_ROWS),C=G.getParameter(W.UNPACK_SKIP_IMAGES);G.pixelStorei(W.UNPACK_ROW_LENGTH,h.width),G.pixelStorei(W.UNPACK_IMAGE_HEIGHT,h.height),G.pixelStorei(W.UNPACK_SKIP_PIXELS,l),G.pixelStorei(W.UNPACK_SKIP_ROWS,u),G.pixelStorei(W.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=ot.get(e),r=ot.get(t),h=ot.get(n.__renderTarget),g=ot.get(r.__renderTarget);G.bindFramebuffer(W.READ_FRAMEBUFFER,h.__webglFramebuffer),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ot.get(e).__webglTexture,i,d+n),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ot.get(t).__webglTexture,a,m+n)),W.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,W.DEPTH_BUFFER_BIT,W.NEAREST);G.bindFramebuffer(W.READ_FRAMEBUFFER,null),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||ot.has(e)){let n=ot.get(e),r=ot.get(t);G.bindFramebuffer(W.READ_FRAMEBUFFER,k),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,n.__webglTexture,i),T?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,r.__webglTexture,a),i===0?T?W.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):W.copyTexSubImage2D(v,a,f,p,l,u,o,s):W.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,W.COLOR_BUFFER_BIT,W.NEAREST);G.bindFramebuffer(W.READ_FRAMEBUFFER,null),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?W.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?W.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):W.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):W.texSubImage2D(W.TEXTURE_2D,a,f,p,o,s,g,_,h);G.pixelStorei(W.UNPACK_ROW_LENGTH,y),G.pixelStorei(W.UNPACK_IMAGE_HEIGHT,b),G.pixelStorei(W.UNPACK_SKIP_PIXELS,x),G.pixelStorei(W.UNPACK_SKIP_ROWS,S),G.pixelStorei(W.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&W.generateMipmap(v),G.unbindTexture()},this.initRenderTarget=function(e){ot.get(e).__webglFramebuffer===void 0&&st.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?st.setTextureCube(e,0):e.isData3DTexture?st.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?st.setTexture2DArray(e,0):st.setTexture2D(e,0),G.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,G.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=br._getDrawingBufferColorSpace(e),t.unpackColorSpace=br._getUnpackColorSpace()}},cy=new Map,ly=new Map,uy=new Map,dy=new Map,fy=null,py=null,my=null,hy=null,gy=null,_y=null,vy=null,yy=null,by=null,xy=null;function Sy(e,t){let n=new Y(e);return`rgba(${Math.round(n.r*255)}, ${Math.round(n.g*255)}, ${Math.round(n.b*255)}, ${t})`}function Cy(e,t){let n=new Y(e);return n.multiplyScalar(t),`#`+n.getHexString()}function wy(e=`#fff6d6`,t=`#f59e0b`,n=128){let r=`${e}|${t}|${n}`;if(cy.has(r))return cy.get(r);let i=document.createElement(`canvas`);i.width=n,i.height=n;let a=i.getContext(`2d`),o=n/2,s=a.createRadialGradient(o,o,0,o,o,o);s.addColorStop(0,e),s.addColorStop(.22,t),s.addColorStop(.56,Sy(t,.34)),s.addColorStop(1,Sy(t,0)),a.fillStyle=s,a.fillRect(0,0,n,n);let c=new hu(i);return c.needsUpdate=!0,cy.set(r,c),c}function Ty(e,t,n,r=!1,i=null,a=`stripes`){let o=`${e}|${t}|${n}|${i||``}|${a}|${r?`A`:`N`}`;if(ly.has(o))return ly.get(o);let s=document.createElement(`canvas`);s.width=512,s.height=512;let c=s.getContext(`2d`),l=Cy(e,r?.8:.86),u=Cy(e,r?.68:.76),d=i||t,f=c.createLinearGradient(0,0,512,0);f.addColorStop(0,e),f.addColorStop(.14,l),f.addColorStop(.25,u),f.addColorStop(.36,l),f.addColorStop(.5,e),f.addColorStop(.6,t),f.addColorStop(.7,d),f.addColorStop(.75,d),f.addColorStop(.8,d),f.addColorStop(.9,t),f.addColorStop(1,e),c.fillStyle=f,c.fillRect(0,0,512,512);let p=c.createLinearGradient(225.28,0,317.44,0);p.addColorStop(0,Sy(t,0)),p.addColorStop(.5,Sy(t,.32)),p.addColorStop(1,Sy(t,0)),c.fillStyle=p,c.fillRect(225.28,0,92.16,512);let m=c.createLinearGradient(450.56,0,512,0);m.addColorStop(0,Sy(t,0)),m.addColorStop(.5,Sy(t,.28)),m.addColorStop(1,Sy(t,0)),c.fillStyle=m,c.fillRect(450.56,0,61.44,512);let h=r?`#14100d`:Cy(e,.48),g=r?.56:.44,_=r?14:11;if(a===`tiger`)for(let e=0;e<_;e++){let n=(e+.5)/_*512+Math.sin(e*2.1)*12,i=(r?20:17)+e%3*4;c.fillStyle=Sy(h,g),c.beginPath(),c.moveTo(10.24,n+i*.45),c.quadraticCurveTo(128,n-i*.75,245.76,n+i*.45),c.lineTo(225.28,n+i*1.1),c.quadraticCurveTo(128,n+i*.15,30.72,n+i*1.1),c.closePath(),c.fill(),c.fillStyle=Sy(t,r?.36:.28),c.beginPath(),c.ellipse(56.32,n-i*.4,24,6,.25,0,Math.PI*2),c.ellipse(199.68,n-i*.4,24,6,-.25,0,Math.PI*2),c.fill()}else if(a===`rosettes`)for(let e=0;e<12;e++){let i=(e+.5)/12*512;c.fillStyle=Sy(h,g*.95),c.beginPath(),c.moveTo(128,i-16),c.lineTo(168.96,i),c.lineTo(128,i+16),c.lineTo(87.04,i),c.closePath(),c.fill(),c.fillStyle=Sy(n,r?.52:.36),c.beginPath(),c.ellipse(128,i,12,7,0,0,Math.PI*2),c.fill();for(let n of[.09,.41,.96]){let r=(i+(n>.3?18:0))%512;c.strokeStyle=Sy(h,g),c.lineWidth=4.5,c.beginPath(),c.ellipse(512*n,r,14+e%3*3,10+e%2*3,e%2?.25:-.25,0,Math.PI*2),c.stroke(),c.fillStyle=Sy(t,.34),c.fill()}}else if(a===`mottled`){for(let e=0;e<16;e++){let n=(e+.5)/16*512;for(let r=0;r<5;r++){let i=(r*.11+e%2*.05)%.54*512,a=(n+Math.sin(r*2.7+e)*16+512)%512;c.fillStyle=r%2==0?Sy(h,g*.72):Sy(t,.34),c.beginPath(),c.ellipse(i,a,22+r%3*7,13+e%2*6,(r-2)*.28,0,Math.PI*2),c.fill()}}for(let e=0;e<26;e++){let t=e/26*512+Math.sin(e*1.7)*5;c.strokeStyle=`rgba(0,0,0,0.18)`,c.lineWidth=3.2,c.beginPath(),c.moveTo(10.24,t),c.bezierCurveTo(112.64,t+8,215.04,t-6,317.44,t+3),c.stroke(),c.strokeStyle=`rgba(255,250,235,0.11)`,c.lineWidth=1.6,c.beginPath(),c.moveTo(10.24,t-2.5),c.bezierCurveTo(112.64,t+5.5,215.04,t-8.5,317.44,t+.5),c.stroke()}}else if(a===`armor`)for(let e=0;e<12;e++){let n=(e+.5)/12*512;c.fillStyle=Sy(h,g*.85),c.fillRect(15.36,n-8,225.28,15);for(let e=0;e<6;e++){let r=512*(.07+e*.072);c.fillStyle=Sy(t,.48),c.beginPath(),c.ellipse(r,n,11,7,0,0,Math.PI*2),c.fill(),c.strokeStyle=`rgba(0,0,0,0.28)`,c.lineWidth=1.5,c.stroke()}}else{for(let e=0;e<_;e++){let t=(e+.5)/_*512+Math.sin(e*2.3)*10,n=(r?18:14)+e%3*3;c.fillStyle=Sy(h,g*.88),c.beginPath(),c.moveTo(20.48,t+n*.3),c.quadraticCurveTo(128,t-n*.6,235.52,t+n*.3),c.lineTo(220.16,t+n*.9),c.quadraticCurveTo(128,t+n*.1,35.84,t+n*.9),c.closePath(),c.fill()}c.fillStyle=Sy(t,.46),c.fillRect(20.48,0,23.04,512),c.fillRect(212.48,0,23.04,512)}if(c.fillStyle=Sy(n,r?.66:.36),c.fillRect(110.08,0,35.84,512),r){c.fillStyle=Sy(n,.46);for(let e=0;e<9;e++){let t=e/9*512+16;c.beginPath(),c.ellipse(51.2,t,24,7,.32,0,Math.PI*2),c.ellipse(204.8,t,24,7,-.32,0,Math.PI*2),c.fill()}}for(let e=0;e<512;e+=10){let t=e/10%2*5;for(let n=0;n<512;n+=10){let r=Math.sin(n*.19+e*.31)*Math.cos(n*.13-e*.23),i=(n+t)%512,a=i>61.44&&i<194.56?4.2:3.5;c.fillStyle=r>.12?`rgba(255,248,232,0.12)`:r<-.15?`rgba(0,0,0,0.13)`:`rgba(255,245,220,0.04)`,c.beginPath(),c.arc(i,e,a,0,Math.PI*2),c.fill(),c.strokeStyle=`rgba(0,0,0,0.12)`,c.lineWidth=.85,c.stroke()}}for(let e=0;e<512;e+=15)c.strokeStyle=`rgba(0,0,0,0.11)`,c.lineWidth=1.4,c.beginPath(),c.moveTo(332.8,e),c.lineTo(435.2,e),c.stroke(),c.strokeStyle=`rgba(255,252,240,0.12)`,c.lineWidth=1,c.beginPath(),c.moveTo(332.8,e+2),c.lineTo(435.2,e+2),c.stroke();if(r)for(let[e,t,n,r]of[[35,110,92,162],[44,124,98,174],[53,138,104,186],[195,210,248,265],[204,224,255,278],[62,330,115,372],[210,355,260,405]])c.strokeStyle=`rgba(38, 18, 12, 0.72)`,c.lineWidth=5.4,c.lineCap=`round`,c.beginPath(),c.moveTo(e,t),c.lineTo(n,r),c.stroke(),c.strokeStyle=`rgba(245, 224, 210, 0.90)`,c.lineWidth=2.5,c.beginPath(),c.moveTo(e,t),c.lineTo(n,r),c.stroke();let v=new hu(s);return v.wrapS=ne,v.wrapT=ne,v.colorSpace=hn,v.needsUpdate=!0,ly.set(o,v),v}function Ey(e=`stripes`){if(uy.has(e))return uy.get(e);let t=document.createElement(`canvas`);t.width=512,t.height=512;let n=t.getContext(`2d`);n.fillStyle=`#787878`,n.fillRect(0,0,512,512);let r=e===`armor`?12:9;for(let t=0;t<512;t+=r){let i=t/r%2*(r*.5);for(let a=0;a<512;a+=r){let o=(a+i)%512,s=r*(.44+(Math.sin(a*.23+t*.37)*.5+.5)*.08),c=n.createRadialGradient(o-s*.15,t-s*.15,s*.1,o,t,s),l=e===`armor`?235:210;c.addColorStop(0,`rgb(${l},${l},${l})`),c.addColorStop(.72,`rgb(138,138,138)`),c.addColorStop(1,`rgb(36,36,36)`),n.fillStyle=c,n.beginPath(),n.arc(o,t,s,0,Math.PI*2),n.fill()}}for(let e=0;e<24;e++){let t=e/24*512+Math.sin(e*2.1)*7;n.strokeStyle=`rgba(22,22,22,0.52)`,n.lineWidth=3.2,n.beginPath(),n.moveTo(0,t),n.bezierCurveTo(128,t+8,281.6,t-8,512,t+2),n.stroke(),n.strokeStyle=`rgba(220,220,220,0.34)`,n.lineWidth=1.6,n.beginPath(),n.moveTo(0,t+2.5),n.bezierCurveTo(128,t+10.5,281.6,t-5.5,512,t+4.5),n.stroke()}for(let e=12;e<512;e+=26)for(let t of[.19,.25,.31]){let r=t*512+Math.sin(e*.1)*4,i=n.createRadialGradient(r,e,1,r,e,8.5);i.addColorStop(0,`rgba(255,255,255,0.82)`),i.addColorStop(.65,`rgba(180,180,180,0.35)`),i.addColorStop(1,`rgba(40,40,40,0.0)`),n.fillStyle=i,n.beginPath(),n.arc(r,e,8.5,0,Math.PI*2),n.fill()}let i=new hu(t);return i.wrapS=ne,i.wrapT=ne,i.needsUpdate=!0,uy.set(e,i),i}function e2(e=`#f5b82e`,t=!0){let n=`${e}|${t?`C`:`H`}`;if(dy.has(n))return dy.get(n);let r=document.createElement(`canvas`);r.width=128,r.height=128;let i=r.getContext(`2d`);i.fillStyle=`#181410`,i.fillRect(0,0,128,128);let a=i.createRadialGradient(64,64,10.24,64,64,56.32);a.addColorStop(0,Cy(e,1.25)),a.addColorStop(.55,e),a.addColorStop(.85,Cy(e,.55)),a.addColorStop(1,`#16110d`),i.fillStyle=a,i.beginPath(),i.arc(64,64,56.32,0,Math.PI*2),i.fill(),i.save(),i.translate(64,64);for(let e=0;e<36;e++){let t=e/36*Math.PI*2;i.strokeStyle=e%2==0?`rgba(255,245,200,0.22)`:`rgba(20,12,6,0.24)`,i.lineWidth=1.6,i.beginPath(),i.moveTo(Math.cos(t)*128*.12,Math.sin(t)*128*.12),i.lineTo(Math.cos(t)*128*.41,Math.sin(t)*128*.41),i.stroke()}i.restore(),i.fillStyle=`#070709`,i.beginPath(),t?i.ellipse(64,64,12.16,38.4,0,0,Math.PI*2):i.ellipse(64,64,24.32,19.2,0,0,Math.PI*2),i.fill(),i.fillStyle=`rgba(255, 255, 255, 0.94)`,i.beginPath(),i.ellipse(47.36,46.08,10.24,7.04,-.45,0,Math.PI*2),i.fill(),i.fillStyle=`rgba(220, 240, 255, 0.48)`,i.beginPath(),i.arc(81.92,83.2,4.096,0,Math.PI*2),i.fill();let o=new hu(r);return o.colorSpace=hn,o.needsUpdate=!0,dy.set(n,o),o}function t2(){if(yy)return yy;let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,26.88,64,64,61.44);n.addColorStop(0,`rgba(215, 246, 255, 0.0)`),n.addColorStop(.32,`rgba(220, 248, 255, 0.58)`),n.addColorStop(.5,`rgba(255, 255, 255, 0.14)`),n.addColorStop(.74,`rgba(220, 248, 255, 0.42)`),n.addColorStop(1,`rgba(215, 246, 255, 0.0)`),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new hu(e);return r.needsUpdate=!0,yy=r,r}function n2(e,t=.62,n=.05){return new gp({color:e,roughness:t,metalness:n})}function Z(e,t,n,r=[0,0,0],i=[0,0,0],a=[1,1,1]){let o=new rl(t,n);return o.position.set(r[0],r[1],r[2]),o.rotation.set(i[0],i[1],i[2]),o.scale.set(a[0],a[1],a[2]),o.castShadow=!0,o.receiveShadow=!0,e.add(o),o}function r2(e,t=16,n=1){let r=e.length>=2&&e[e.length-1].z<e[0].z?[...e].reverse():e,i=[],a=[],o=[],s=r.length,c=t+1;for(let e=0;e<s;e++){let o=r[e],c=e/Math.max(1,s-1)*n,l=o.ridge||0,u=o.flatBottom||0,d=o.fold||0;for(let e=0;e<=t;e++){let n=e/t,r=n*Math.PI*2,s=Math.cos(r),f=Math.sin(r),p=s*(o.rx+d),m=f*(o.ry+d*.7);if(f>.55&&l>0){let e=(f-.55)/.45;m+=e*e*l*o.ry}f<0&&u>0&&(m*=1-u*Math.abs(f)),i.push((o.x||0)+p,o.y+m,o.z),a.push(n,c)}}for(let e=0;e<s-1;e++)for(let n=0;n<t;n++){let t=e*c+n,r=(e+1)*c+n,i=(e+1)*c+(n+1),a=e*c+(n+1);o.push(t,a,r),o.push(r,a,i)}let l=r[0],u=i.length/3;i.push(l.x||0,l.y,l.z),a.push(.5,0);for(let e=0;e<t;e++)o.push(u,e+1,e);let d=r[s-1],f=i.length/3;i.push(d.x||0,d.y,d.z),a.push(.5,n);let p=(s-1)*c;for(let e=0;e<t;e++)o.push(f,p+e,p+e+1);let m=new ps;return m.setAttribute(`position`,new ts(i,3)),m.setAttribute(`uv`,new ts(a,2)),m.setIndex(o),m.computeVertexNormals(),m}function i2(e,t,n,r,i,a,o,s,c=12,l=!1){let u=new q(...e),d=new q(...t).clone().sub(u);if(d.length()<1e-4)return new ap(i,8,6);let f=d.clone().normalize(),p=Math.abs(f.z)<.92?new q(0,0,1):new q(1,0,0),m=new q().crossVectors(p,f).normalize(),h=new q().crossVectors(f,m).normalize(),g=l?[{t:-.04,rx:n*.9,rz:r*.9},{t:.14,rx:n*1.04,rz:r*1.04},{t:.34,rx:i*.96,rz:a*.96},{t:.5,rx:i*1.05,rz:a*1.05},{t:.72,rx:(i+o)*.5,rz:(a+s)*.5},{t:.88,rx:o*1.04,rz:s*1.04},{t:1.04,rx:o*.96,rz:s*.96}]:[{t:-.04,rx:n*.88,rz:r*.88},{t:.16,rx:n,rz:r},{t:.46,rx:i,rz:a},{t:.78,rx:(i+o)*.52,rz:(a+s)*.52},{t:1.04,rx:o,rz:s}],_=c+1,v=g.length*_,y=new Float32Array((v+2)*3),b=new Float32Array((v+2)*2),x=[],S=new q;for(let e=0;e<g.length;e++){let t=g[e];S.copy(u).addScaledVector(d,t.t);for(let n=0;n<=c;n++){let r=n/c,i=r*Math.PI*2,a=Math.cos(i),o=Math.sin(i),s=e*_+n;y[s*3]=S.x+m.x*(a*t.rx)+h.x*(o*t.rz),y[s*3+1]=S.y+m.y*(a*t.rx)+h.y*(o*t.rz),y[s*3+2]=S.z+m.z*(a*t.rx)+h.z*(o*t.rz),b[s*2]=r,b[s*2+1]=Math.max(0,Math.min(1,t.t))}}for(let e=0;e<g.length-1;e++)for(let t=0;t<c;t++){let n=e*_+t,r=(e+1)*_+t,i=(e+1)*_+(t+1),a=e*_+(t+1);x.push(n,a,r),x.push(r,a,i)}y[v*3]=u.x-d.x*.04,y[v*3+1]=u.y-d.y*.04,y[v*3+2]=u.z-d.z*.04,b[v*2]=.5,b[v*2+1]=0;for(let e=0;e<c;e++)x.push(v,e+1,e);let C=v+1;y[C*3]=u.x+d.x*1.04,y[C*3+1]=u.y+d.y*1.04,y[C*3+2]=u.z+d.z*1.04,b[C*2]=.5,b[C*2+1]=1;let w=(g.length-1)*_;for(let e=0;e<c;e++)x.push(C,w+e,w+e+1);let T=new ps;return T.setAttribute(`position`,new To(y,3)),T.setAttribute(`uv`,new To(b,2)),T.setIndex(x),T.computeVertexNormals(),T}function a2(e,t,n,r,i,a,o){let s=new ap(i,12,10),c=new ap(i*1.15,10,6,0,Math.PI*2,0,Math.PI*.56);for(let l of[-1,1]){Z(e,new bu(i*.42,i*1.4,4,7),a.skinMat,[t*.96*l,n+i*.95,r+i*.08],[Math.PI/2-.14,l*.12,0]),Z(e,new ap(i*1.24,8,6),a.eyeSocketMat,[t*.93*l,n,r]);let u=Z(e,s,a.eyeIrisMat,[l*t,n,r+i*.12],[0,l>0?0:Math.PI,0]),d=new J;d.position.set(l*t,n,r+i*.12);let f=new rl(c,a.skinMat);f.rotation.z=l*-.15,d.add(f),d.rotation.z=l*.72,e.add(d),o.push({pivot:d,side:l,eyeMesh:u})}}function o2(e,t=.72,n=.04,r=null,i={}){return new gp({color:r?0xffffff:e,map:r,roughness:t,metalness:n,...i})}function Q(e,t,n,r,i,a){let o=new rl(t,n);return r&&o.position.set(r[0],r[1],r[2]),i&&o.rotation.set(i[0],i[1],i[2]),a&&o.scale.set(a[0],a[1],a[2]),o.castShadow=!0,o.receiveShadow=!0,e.add(o),o}function s2(e,t=14){let n=e.length>=2&&e[e.length-1].z<e[0].z?[...e].reverse():e,r=n.length,i=t+1,a=r*i,o=new Float32Array((a+2)*3),s=new Float32Array((a+2)*2),c=[];for(let e=0;e<r;e++){let a=n[e],c=e/Math.max(1,r-1),l=a.flattenBottom??.86,u=a.ridge??.05,d=a.x||0;for(let n=0;n<=t;n++){let r=n/t,f=r*Math.PI*2,p=Math.cos(f),m=Math.sin(f),h=d+p*a.rx,g=a.y+m*a.ry*(m<0?l:1);if(m>.65&&u>0){let e=(m-.65)/.35;g+=e*e*a.ry*u}let _=a.z,v=e*i+n;o[v*3]=h,o[v*3+1]=g,o[v*3+2]=_,s[v*2]=r,s[v*2+1]=c}}for(let e=0;e<r-1;e++)for(let n=0;n<t;n++){let t=e*i+n,r=(e+1)*i+n,a=(e+1)*i+(n+1),o=e*i+(n+1);c.push(t,o,r),c.push(r,o,a)}let l=n[0];o[a*3]=l.x||0,o[a*3+1]=l.y,o[a*3+2]=l.z,s[a*2]=.5,s[a*2+1]=0;for(let e=0;e<t;e++)c.push(a,e+1,e);let u=n[r-1],d=a+1;o[d*3]=u.x||0,o[d*3+1]=u.y,o[d*3+2]=u.z,s[d*2]=.5,s[d*2+1]=1;let f=(r-1)*i;for(let e=0;e<t;e++)c.push(d,f+e,f+e+1);let p=new ps;return p.setAttribute(`position`,new To(o,3)),p.setAttribute(`uv`,new To(s,2)),p.setIndex(c),p.computeVertexNormals(),p}function c2(e,t,n,r,i,a,o,s,c=10){let l=new q(...e),u=new q(...t).clone().sub(l);if(u.length()<1e-4)return new ap(i,8,6);let d=u.clone().normalize(),f=Math.abs(d.z)<.92?new q(0,0,1):new q(1,0,0),p=new q().crossVectors(f,d).normalize(),m=new q().crossVectors(d,p).normalize(),h=[{t:-.04,rx:n*.85,rz:r*.85},{t:.14,rx:n,rz:r},{t:.45,rx:i,rz:a},{t:.78,rx:(i+o)*.52,rz:(a+s)*.52},{t:1.04,rx:o,rz:s}],g=c+1,_=h.length*g,v=new Float32Array((_+2)*3),y=new Float32Array((_+2)*2),b=[],x=new q;for(let e=0;e<h.length;e++){let t=h[e];x.copy(l).addScaledVector(u,t.t);for(let n=0;n<=c;n++){let r=n/c,i=r*Math.PI*2,a=Math.cos(i),o=Math.sin(i),s=e*g+n;v[s*3]=x.x+p.x*(a*t.rx)+m.x*(o*t.rz),v[s*3+1]=x.y+p.y*(a*t.rx)+m.y*(o*t.rz),v[s*3+2]=x.z+p.z*(a*t.rx)+m.z*(o*t.rz),y[s*2]=r,y[s*2+1]=Math.max(0,Math.min(1,t.t))}}for(let e=0;e<h.length-1;e++)for(let t=0;t<c;t++){let n=e*g+t,r=(e+1)*g+t,i=(e+1)*g+(t+1),a=e*g+(t+1);b.push(n,a,r),b.push(r,a,i)}x.copy(l).addScaledVector(u,h[0].t),v[_*3]=x.x,v[_*3+1]=x.y,v[_*3+2]=x.z,y[_*2]=.5,y[_*2+1]=0;for(let e=0;e<c;e++)b.push(_,e+1,e);let S=_+1;x.copy(l).addScaledVector(u,h[h.length-1].t),v[S*3]=x.x,v[S*3+1]=x.y,v[S*3+2]=x.z,y[S*2]=.5,y[S*2+1]=1;let C=(h.length-1)*g;for(let e=0;e<c;e++)b.push(S,C+e,C+e+1);let w=new ps;return w.setAttribute(`position`,new To(v,3)),w.setAttribute(`uv`,new To(y,2)),w.setIndex(b),w.computeVertexNormals(),w}function l2(e,t,n,r,i,a=10,o=8){let s=new _d(new q(...e),new q(...t),new q(...n)),c=s.getPoints(a),l=o+1,u=(a+1)*l,d=new Float32Array((u+2)*3),f=new Float32Array((u+2)*2),p=[],m=new q(0,1,0),h=new q,g=new q,_=new q;for(let e=0;e<=a;e++){let t=e/a,n=c[e];s.getTangent(t,h).normalize(),Math.abs(h.dot(m))>.96?g.set(1,0,0).cross(h).normalize():g.copy(m).cross(h).normalize(),_.copy(h).cross(g).normalize();let u=r*(1-t)+i*t;for(let r=0;r<=o;r++){let i=r/o,a=i*Math.PI*2,s=Math.cos(a),c=Math.sin(a),p=e*l+r;d[p*3]=n.x+(g.x*s+_.x*c)*u,d[p*3+1]=n.y+(g.y*s+_.y*c)*u,d[p*3+2]=n.z+(g.z*s+_.z*c)*u,f[p*2]=i,f[p*2+1]=t}}for(let e=0;e<a;e++)for(let t=0;t<o;t++){let n=e*l+t,r=(e+1)*l+t,i=(e+1)*l+(t+1),a=e*l+(t+1);p.push(n,a,r),p.push(r,a,i)}d[u*3]=c[0].x,d[u*3+1]=c[0].y,d[u*3+2]=c[0].z,f[u*2]=.5,f[u*2+1]=0;for(let e=0;e<o;e++)p.push(u,e+1,e);let v=u+1;d[v*3]=c[a].x,d[v*3+1]=c[a].y,d[v*3+2]=c[a].z,f[v*2]=.5,f[v*2+1]=1;let y=a*l;for(let e=0;e<o;e++)p.push(v,y+e,y+e+1);let b=new ps;return b.setAttribute(`position`,new To(d,3)),b.setAttribute(`uv`,new To(f,2)),b.setIndex(p),b.computeVertexNormals(),b}function u2(e,t,n){let r=new Sd;r.moveTo(0,0),r.lineTo(e*.46,t*.34),r.lineTo(e*.12,t),r.lineTo(-e*.36,t*.56),r.lineTo(-e*.32,0),r.closePath();let i=new ep(r,{depth:n,bevelEnabled:!0,bevelThickness:n*.4,bevelSize:n*.3,bevelSegments:2});return i.translate(0,0,-n*.5),i.rotateY(Math.PI/2),i.computeVertexNormals(),i}function d2(e,{isAlpha:t=!1,colorSeed:n=null,enableBump:r=!0}={}){let i=new J;i.userData.speciesId=e.id,i.userData.isAlphaVisual=!!t;let a=e.colors,o=e.bodyPlan,s=o.startsWith(`quad_`),c=t?a.alphaPrimary:a.primary,l=t?a.alphaAccent:a.accent,u=a.pattern||(o===`biped_dilo`||o===`biped_hypsi`||o===`snake_boa`?`mottled`:o===`quad_trike`||o===`quad_stego`||o===`biped_pachy`||o===`quad_ankylo`||o===`quad_sauropod_bulk`?`armor`:`stripes`),d=Ty(c,a.secondary,l,t,a.belly,u),f=Ey(u),p=r!==!1,m=typeof n==`number`?n:Math.random(),h=Math.sin(m*127.1)*43758.5453%1*.036-.018,g=Math.sin(m*311.7)*43758.5453%1*.06-.02,_=new Y(0xffffff);_.offsetHSL(h,0,g);let v=t?.54:.62,y=t?.088:.068,b=new gp({color:_.clone(),map:d,bumpMap:p?f:null,bumpScale:y,roughness:v,metalness:.06}),x=new Y(`#dad2c6`).offsetHSL(h,0,g*.5),S=new gp({color:x.clone(),map:d,bumpMap:p?f:null,bumpScale:y*.85,roughness:v+.04,metalness:.05}),C=o2(l,.52,.08),w=o2(t?`#e8dcc0`:`#d2c4a6`,.44,.08),T=o2(`#3b3329`,.55,.06),E=o2(`#1a1612`,.36,.16),D=o2(`#f5efe0`,.28,.06),O=o2(`#6b282b`,.42,.04),k=o2(`#e0c3b6`,.85,0),A=o2(`#151210`,.82,0),j=new gp({map:e2(a.eye,e.diet===`carnivore`),color:0xffffff,emissive:new Y(a.eye).multiplyScalar(.14),roughness:.08,metalness:.14}),M=o2(`#120e0c`,.9,0),N=[b,S],P=[_.clone(),x.clone()],F=new J;i.add(F);let ee={root:i,body:F,isAlpha:t,skinMats:N,baseSkinColors:P,baseRoughness:v,bumpTex:f,bumpScaleVal:y,mats:{skinMat:b,darkSkinMat:S,accentMat:C,hornMat:w,beakMat:T,clawMat:E,toothMat:D,gumMat:O,scarMat:k,eyeSocketMat:A,eyeIrisMat:j,nostrilMat:M}};if(o===`flyer_quetz`)return function(e,t){let{root:n,body:r,mats:i,isAlpha:a,skinMats:o,baseSkinColors:s,baseRoughness:c,bumpTex:l,bumpScaleVal:u}=t,d=e.baseHeight,f=e.baseLength,p=e.wingspan||11.5,m=d*.46,h=[],g=[],_=[],v=new J;v.position.set(0,m,0),r.add(v);let y=f*.36,b=d*.155*(a?1.12:1),x=d*.185,S=Z(v,r2([{z:-y*.56,y:-.06,rx:b*.3,ry:x*.34},{z:-y*.24,y:0,rx:b*.72,ry:x*.76},{z:y*.12,y:.05,rx:b*1.08,ry:x*1.14,ridge:.14},{z:y*.38,y:.09,rx:b*.94,ry:x*1.02,ridge:.1},{z:y*.58,y:.14,rx:b*.62,ry:x*.68}],18),i.skinMat);if(a)for(let e=0;e<3;e++)Z(v,new yu(.05,.34,.04),i.scarMat,[b*.92,.06-e*.09,.16-e*.16],[0,0,.35]);let C=new J;C.position.set(0,x*.38,y*.42),v.add(C);let w=d*.6;Z(C,r2([{z:-.22,y:-.1,rx:b*.66,ry:x*.72},{z:w*.1,y:w*.14,rx:b*.5,ry:x*.56},{z:w*.28,y:w*.42,rx:b*.36,ry:x*.44,ridge:.08},{z:w*.46,y:w*.72,rx:b*.31,ry:x*.38,ridge:.08},{z:w*.6,y:w*.98,rx:b*.29,ry:x*.35}],14),i.skinMat);let T=new J;T.position.set(0,w*.98,w*.6),C.add(T);let E=n2(a?`#4a433d`:`#63594d`,.48,.08),D=n2(a?`#d9a452`:`#c99c58`,.42,.1);Z(T,r2([{z:-.34,y:.02,rx:.25,ry:.28},{z:.05,y:.06,rx:.3,ry:.34,ridge:.1},{z:.42,y:.04,rx:.24,ry:.28}],14),i.skinMat),Z(T,r2([{z:.32,y:.03,rx:.22,ry:.26},{z:1.2,y:-.02,rx:.13,ry:.18}],12),E),Z(T,r2([{z:1.14,y:-.02,rx:.13,ry:.18},{z:2.55,y:-.08,rx:.035,ry:.055}],10),D);for(let e of[-1,1])Z(T,new ap(.065,7,5),i.nostrilMat,[e*.15,.03,.85],[0,0,0],[.5,.7,2.2]);let O=new J;O.position.set(0,-.07,.18),T.add(O),Z(O,r2([{z:-.06,y:-.04,rx:.22,ry:.12},{z:.85,y:-.06,rx:.12,ry:.09},{z:2.28,y:-.04,rx:.03,ry:.04}],10),D),Z(O,new ap(.16,8,6),i.accentMat,[0,-.1,.28],[0,0,0],[.85,.65,2.1]);let k=a?1.34:1.04,A=new Sd;A.moveTo(-.32,.1),A.quadraticCurveTo(.18,.96*k,1.25*k,.15),A.lineTo(.28,.06),A.closePath();let j=new ep(A,{depth:.07,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:2});j.center(),Z(T,j,i.accentMat,[0,.4*k,.34],[0,Math.PI/2,0]),a2(T,.25,.12,.24,.095,i,h);let M=new la;M.position.set(0,.02,1.15),T.add(M);let N=new gp({color:new Y(a?`#7d6854`:`#c9b393`),map:i.skinMat.map,bumpMap:i.skinMat.bumpMap,bumpScale:u*.45,roughness:.58,metalness:.04,side:2}),P=n2(a?`#574e46`:`#a8967c`,.48,.08),F=n2(a?`#3b332c`:`#7a6955`,.62,.04),ee=p*.5,te=ee*.34,ne=ee*.66,I={};for(let e of[-1,1]){let t=new J;t.position.set(e*b*.88,x*.38,y*.24),v.add(t),Z(t,new ap(b*.42,10,8),i.skinMat,[0,0,0]),Z(t,i2([0,0,0],[e*te,.05,.14],.18,.2,.14,.16,.11,.13,10),i.skinMat);let n=new Sd;n.moveTo(0,.12),n.lineTo(e*te,.16),n.quadraticCurveTo(e*te*.55,-.58,0,-1.08),n.closePath();let r=new ip(n,6);r.rotateX(-Math.PI/2),Z(t,r,N,[0,.02,0]);for(let n of[.35,.68])Z(t,new bu(.022,.72,3,5),F,[e*te*n,.03,-.26],[Math.PI/2,0,e*.22]);let a=new J;a.position.set(e*te,.05,.14),t.add(a),Z(a,new ap(.115,8,6),P,[0,0,0]);for(let t of[-.06,0,.06])Z(a,new Cu(.025,.22,5),i.clawMat,[e*.05,-.04,.14+t],[Math.PI*.45,e*.2,0]);Z(a,i2([0,0,0],[e*ne,-.04,-.32],.105,.115,.072,.08,.025,.028,10),P);let o=new Sd;o.moveTo(0,.06),o.lineTo(e*ne,-.28),o.quadraticCurveTo(e*ne*.56,-.82,0,-.78),o.closePath();let s=new ip(o,8);s.rotateX(-Math.PI/2),Z(a,s,N,[0,0,0]);for(let t of[.22,.48,.72])Z(a,new bu(.018,.65*(1-t*.45),3,5),F,[e*ne*t,.01,-.24-t*.12],[Math.PI/2,0,e*.35]);I[e<0?`left`:`right`]={shoulder:t,elbow:a,side:e}}let re=m*.96;for(let e of[-1,1]){let t=new J;t.position.set(e*b*.52,-x*.32,-y*.3),v.add(t),Z(t,i2([0,.08,0],[0,-re*.44,.06],.16,.19,.13,.15,.09,.1,9),i.skinMat);let n=new J;n.position.set(0,-re*.44,.06),t.add(n),Z(n,i2([0,0,0],[0,-re*.52,-.06],.085,.095,.065,.072,.075,.085,8),i.skinMat);for(let e of[-.14,0,.14])Z(n,new bu(.035,.24,3,5),i.skinMat,[e,-re*.5,.1],[Math.PI/2,e*2,0]),Z(n,new Cu(.025,.1,4),i.clawMat,[e*1.15,-re*.51,.24],[Math.PI/2+.2,0,0]);_.push({hip:t,knee:n,side:e,isFront:!1})}let ie=new J;return ie.position.set(0,-.02,-y*.5),v.add(ie),Z(ie,r2([{z:-.68,y:-.04,rx:.05,ry:.05},{z:.05,y:0,rx:.2,ry:.22}],10),i.skinMat),g.push(ie),{root:n,body:r,torsoGroup:v,torsoMesh:S,neckGroup:C,headGroup:T,jawGroup:O,snoutAnchor:M,frillGroup:null,eyelids:h,tailSegments:g,legs:_,wings:I,skinMats:o,baseSkinColors:s,baseRoughness:c,bumpTex:l,bumpScaleVal:u,plan:`flyer_quetz`,isQuad:!1,isAlphaVisual:!!a,baseBodyY:m,animPhase:Math.random()*Math.PI*2,breathPhase:Math.random()*Math.PI*2,breathScale:1,blinkTimer:2+Math.random()*3.5,blinkAmount:0,blinkCount:0,restBlend:0,flyBlend:0,wetness:0}}(e,ee);if(o===`snake_boa`)return function(e,t){let{root:n,body:r,mats:i,isAlpha:a,skinMats:o,baseSkinColors:s,baseRoughness:c,bumpTex:l,bumpScaleVal:u}=t,d=e.baseLength,f=a?.64:.54,p=f*.85,m=[],h=[],g=new J;g.position.set(0,p,0),r.add(g);let _=Z(g,r2([{z:-.68,y:0,rx:f*.88,ry:f*.78,flatBottom:.24},{z:0,y:0,rx:f*.94,ry:f*.84,flatBottom:.24},{z:.85,y:0,rx:f*.8,ry:f*.74,flatBottom:.2}],16),i.skinMat),v=new J;v.position.set(0,.04,.78),g.add(v),Z(v,r2([{z:-.14,y:0,rx:f*.8,ry:f*.72,flatBottom:.18},{z:.55,y:.14,rx:f*.64,ry:f*.58,flatBottom:.16},{z:1.15,y:.22,rx:f*.54,ry:f*.48,flatBottom:.15}],14),i.skinMat);let y=new J;y.position.set(0,.22,1.1),v.add(y),Z(y,r2([{z:-.22,y:0,rx:f*.54,ry:f*.42,flatBottom:.25},{z:.18,y:.05,rx:f*.82,ry:f*.48,flatBottom:.3,ridge:.06},{z:.64,y:.02,rx:f*.54,ry:f*.36,flatBottom:.3},{z:1.06,y:-.02,rx:f*.28,ry:f*.2,flatBottom:.32}],14),i.skinMat);for(let e of[-1,1])Z(y,new ap(f*.12,7,5),i.skinMat,[e*f*.22,.06,.86]),Z(y,new ap(f*.06,6,5),i.nostrilMat,[e*f*.25,.07,.9]);let b=new J;b.position.set(0,-.07,.08),y.add(b),Z(b,r2([{z:0,y:-.04,rx:f*.62,ry:f*.2,flatBottom:.35},{z:.58,y:-.04,rx:f*.44,ry:f*.16,flatBottom:.35},{z:.94,y:-.02,rx:f*.22,ry:f*.1,flatBottom:.35}],10),i.skinMat);for(let e of[-1,1])Z(y,new Cu(.036,.16,5),i.toothMat,[e*f*.3,-.06,.68],[Math.PI,0,0]);let x=n2(`#b82433`,.35,.05);Z(b,new yu(.04,.02,.32),x,[0,.02,1.02]),Z(b,new yu(.02,.02,.15),x,[-.04,.02,1.22],[0,-.38,0]),Z(b,new yu(.02,.02,.15),x,[.04,.02,1.22],[0,.38,0]),a2(y,f*.54,.11,.42,f*.18,i,m);let S=new la;S.position.set(0,.06,.88),y.add(S);let C=(d-2.6)/14,w=g;for(let e=0;e<14;e++){let t=e/14,n=(e+1)/14,r=f*(.98-t**1.45*.84),o=f*(.98-n**1.45*.88),s=new J;s.position.set(0,0,e===0?-.58:-C*.92),w.add(s),Z(s,r2([{z:-C*1.02,y:0,rx:o,ry:o*.85,flatBottom:.24},{z:-C*.48,y:0,rx:(r+o)*.52,ry:(r+o)*.45,flatBottom:.24},{z:C*.14,y:0,rx:r*.98,ry:r*.84,flatBottom:.24}],14),i.skinMat),a&&e>=1&&e<=7&&e%2==1&&Z(s,new yu(.06,.24,.04),i.scarMat,[r*.86,.12,-C*.45],[.2,0,.45]),h.push(s),w=s}return{root:n,body:r,torsoGroup:g,torsoMesh:_,neckGroup:v,headGroup:y,jawGroup:b,snoutAnchor:S,frillGroup:null,eyelids:m,tailSegments:h,snakeSegments:h,legs:[],skinMats:o,baseSkinColors:s,baseRoughness:c,bumpTex:l,bumpScaleVal:u,plan:`snake_boa`,isQuad:!1,isAlphaVisual:!!a,baseBodyY:p,animPhase:Math.random()*Math.PI*2,breathPhase:Math.random()*Math.PI*2,breathScale:1,blinkTimer:3+Math.random()*4,blinkAmount:0,blinkCount:0,restBlend:0,wetness:0}}(e,ee);if(o===`quad_sauropod_tall`||o===`quad_sauropod_bulk`)return function(e,t){let{root:n,body:r,mats:i,isAlpha:a,skinMats:o,baseSkinColors:s,baseRoughness:c,bumpTex:l,bumpScaleVal:u}=t,d=e.bodyPlan===`quad_sauropod_tall`,f=e.baseHeight,p=e.baseLength,m=a?1.12:1,h=d?f*.42:f*.43,g=p*.34,_=(d?2.45:2.85)*m,v=(d?2.85:3.05)*m,y=h+v*.42,b=[],x=[],S=[],C=[],w=new J;w.position.set(0,y,0),r.add(w);let T=d?.85:.32,E=Z(w,r2([{z:-g*.56,y:-.35,rx:_*.52,ry:v*.5,ridge:.08},{z:-g*.38,y:-.1,rx:_*.88,ry:v*.84,ridge:.1,fold:.06},{z:-g*.14,y:.18,rx:_*1.06,ry:v*1.04,ridge:.1},{z:g*.06,y:.28+T*.35,rx:_*1.08,ry:v*1.08,ridge:.11,fold:.07},{z:g*.28,y:.38+T*.78,rx:_*1.04,ry:v*1.06,ridge:.14},{z:g*.46,y:.44+T,rx:_*.84,ry:v*.9,ridge:.12,fold:.06},{z:g*.58,y:.52+T,rx:_*.66,ry:v*.72,ridge:.08}],18,1.4),i.skinMat),D=a?9:6;for(let e=0;e<D;e++){let t=e/(D-1),n=-g*.38+t*g*.82,r=v*.94+t*T+Math.sin(t*Math.PI)*.18;Z(w,new ap((a?.32:.2)*(.75+Math.sin(t*Math.PI)*.45),8,6),a?i.accentMat:i.skinMat,[0,r,n],[0,0,0],[.75,.55,1.4])}if(a)for(let e=0;e<4;e++)Z(w,new yu(.1,1.25,.08),i.scarMat,[_*1.02,.2-e*.24,1.2-e*.55],[0,0,.32]);let O=new J;O.position.set(0,.48+T,g*.46),w.add(O);let k=p*(d?.35:.32),A=k/4,j=d?-.56:-.34,M=O;for(let e=0;e<4;e++){let t=1-e/4,n=1-(e+1)/4,r=_*(.2+t**1.25*.46),a=v*(.21+t**1.2*.5),o=_*(.18+n**1.25*.44),s=v*(.19+n**1.2*.48),c=new J;c.position.set(0,0,e===0?0:A*.9),c.rotation.x=e===0?j:e===1?-.05:e===2?.08:.14,M.add(c),Z(c,r2([{z:-A*.22,y:0,rx:r*1.04,ry:a*1.06,ridge:.08},{z:A*.22,y:.04,rx:r*.72+o*.28,ry:a*.72+s*.28,ridge:.09,fold:.05},{z:A*.62,y:.02,rx:r*.34+o*.66,ry:a*.34+s*.66,ridge:.08},{z:A*1.04,y:0,rx:o*1.02,ry:s*1.02,ridge:.06}],14),i.skinMat),S.push(c),M=c}let N=new J;N.position.set(0,.06,A*.96),N.rotation.x=d?.42:.22,M.add(N);let P=d?1.05:1.12;Z(N,r2([{z:-.35*P,y:.02,rx:.46*P,ry:.48*P},{z:.15*P,y:.16,rx:.52*P,ry:.56*P,ridge:.1},{z:.72*P,y:.14,rx:.44*P,ry:.44*P,ridge:.08},{z:1.24*P,y:-.02,rx:.36*P,ry:.3*P,flatBottom:.35},{z:1.48*P,y:-.06,rx:.22*P,ry:.18*P,flatBottom:.4}],14),i.skinMat),Z(N,new ap(.18*P,8,6),i.skinMat,[0,.34*P,.56*P],[0,0,0],[1.1,.75,1.35]);for(let e of[-1,1])Z(N,new ap(.065*P,6,5),i.nostrilMat,[e*.16*P,.34*P,.64*P]),Z(N,new ap(.24*P,8,6),i.skinMat,[e*.38*P,-.04,.12*P],[0,0,0],[.65,.9,1.2]);let F=new J;F.position.set(0,-.14*P,.12*P),N.add(F),Z(F,r2([{z:-.08,y:-.04,rx:.38*P,ry:.18*P,flatBottom:.35},{z:.65*P,y:-.06,rx:.34*P,ry:.16*P,flatBottom:.35},{z:1.24*P,y:-.04,rx:.22*P,ry:.12*P,flatBottom:.35}],10),i.skinMat),a2(N,.44*P,.18*P,.28*P,.12*P,i,b);let ee=new la;ee.position.set(0,.2*P,.95*P),N.add(ee);let te=[{side:-1,x:-_*.72,z:g*.32,isFront:!0,h:h+T*.62},{side:1,x:_*.72,z:g*.32,isFront:!0,h:h+T*.62},{side:-1,x:-_*.74,z:-g*.3,isFront:!1,h:h-.12},{side:1,x:_*.74,z:-g*.3,isFront:!1,h:h-.12}];for(let e of te){let t=new J,n=e.isFront?T*.58-v*.14:-v*.2;t.position.set(e.x,n,e.z),w.add(t);let r=e.h*.5,a=e.h*.5,o=e.isFront?_*.38:_*.43;Z(t,new ap(o*1.12,12,10),i.skinMat,[-e.side*o*.16,o*.28,0],[0,0,0],[.95,1.22,1.18]);let s=e.isFront?-.22:.28;Z(t,i2([0,o*.35,0],[0,-r,s],o*1.05,o*1.16,o*.9,o*.98,o*.74,o*.78,12,!0),i.skinMat);let c=new J;c.position.set(0,-r,s),t.add(c),Z(c,i2([0,.08,0],[0,-a+o*.26,-s*.5],o*.74,o*.78,o*.66,o*.7,o*.86,o*.9,12,!0),i.skinMat);let l=-a+o*.22,u=-s*.5;Z(c,new Su(o*.84,o*.94,o*.44,12),i.skinMat,[0,l,u+.06]);for(let e of[-.55,-.18,.18,.55])Z(c,new ap(o*.2,7,6),i.hornMat,[Math.sin(e)*o*.84,l-o*.06,u+.06+Math.cos(e)*o*.86],[0,e,0],[.85,.75,.7]);C.push({hip:t,knee:c,side:e.side,isFront:e.isFront})}let ne=p*.34,I=ne/5,re=w;for(let e=0;e<5;e++){let t=1-e/5,n=1-(e+1)/5,r=Math.max(.1,_*.62*t**1.15),a=Math.max(.1,v*.58*t**1.12),o=Math.max(.08,_*.56*n**1.18),s=Math.max(.08,v*.54*n**1.15),c=new J;c.position.set(0,e===0?-.22:-.05,e===0?-g*.44:-I*.9),re.add(c),Z(c,r2([{z:-I*1.04,y:-.05,rx:o,ry:s,ridge:.06},{z:-I*.48,y:0,rx:(r+o)*.52,ry:(a+s)*.52,ridge:.08},{z:.25,y:.02,rx:r*1.02,ry:a*1.02,ridge:.08}],12),i.skinMat),x.push(c),re=c}let ie=new J;ie.visible=!1;let L=n2(a?e.colors.alphaPrimary:e.colors.primary,.72,.04);return Z(ie,new ap(_*1.1,8,6),L,[0,y,0],[0,0,0],[1,1,g/(_*2)]),Z(ie,new Su(.45,1.15,k,6),L,[0,y+k*.35,g*.5+k*.32],[d?.52:.72,0,0]),Z(ie,new Cu(.95,ne,6),L,[0,y-.5,-g*.5-ne*.45],[-Math.PI/2,0,0]),n.add(ie),{root:n,body:r,torsoGroup:w,torsoMesh:E,neckGroup:O,neckSegments:S,headGroup:N,jawGroup:F,snoutAnchor:ee,frillGroup:null,eyelids:b,tailSegments:x,legs:C,lodMesh:ie,skinMats:o,baseSkinColors:s,baseRoughness:c,bumpTex:l,bumpScaleVal:u,plan:e.bodyPlan,isQuad:!0,isAlphaVisual:!!a,baseBodyY:y,animPhase:Math.random()*Math.PI*2,breathPhase:Math.random()*Math.PI*2,breathScale:1,blinkTimer:2+Math.random()*3.5,blinkAmount:0,blinkCount:0,restBlend:0,tuckBlend:0,wetness:0}}(e,ee);if(o===`quad_ankylo`)return function(e,t){let{root:n,body:r,mats:i,isAlpha:a,skinMats:o,baseSkinColors:s,baseRoughness:c,bumpTex:l,bumpScaleVal:u}=t,d=e.baseHeight,f=e.baseLength,p=a?1.16:1,m=d*.42,h=f*.48,g=1.48*p,_=.92*p,v=m+_*.5,y=[],b=[],x=[],S=new J;S.position.set(0,v,0),r.add(S);let C=Z(S,r2([{z:-h*.55,y:-.08,rx:g*.48,ry:_*.54,flatBottom:.35},{z:-h*.22,y:.04,rx:+g,ry:_*.96,flatBottom:.38,ridge:.08},{z:h*.14,y:.08,rx:g*1.06,ry:_*1.02,flatBottom:.38,ridge:.08},{z:h*.44,y:.02,rx:g*.8,ry:_*.8,flatBottom:.35},{z:h*.56,y:-.02,rx:g*.54,ry:_*.58,flatBottom:.3}],18),i.skinMat);for(let e=0;e<5;e++){let t=-h*.36+e/4*h*.72,n=g*(.7+Math.sin(e/4*Math.PI)*.34);for(let r of[-1,1]){let o=(a?.56:.42)*(.85+Math.sin(e/4*Math.PI)*.35);Z(S,new Cu(.16,o,6),i.hornMat,[r*(n+o*.22),-.04,t],[0,0,-r*(Math.PI*.46)]),Z(S,new ap(.24*p,8,6),e%2==0?i.accentMat:i.skinMat,[r*n*.52,_*.76,t],[0,0,r*-.25],[.9,.55,1.3])}Z(S,new ap(.25*p,8,6),a?i.accentMat:i.hornMat,[0,_*.94,t],[0,0,0],[.8,.55,1.2])}let w=new J;w.position.set(0,-.04,h*.48),S.add(w),Z(w,r2([{z:-.15,y:0,rx:g*.54,ry:_*.54},{z:.65,y:-.04,rx:g*.42,ry:_*.44}],14),i.skinMat);for(let e of[-1,1])Z(w,new Cu(.13,.36*p,6),i.hornMat,[e*.52,.22,.26],[0,0,-e*.85]);let T=new J;T.position.set(0,-.04,.65),w.add(T),Z(T,r2([{z:-.15,y:.02,rx:.54,ry:.42,flatBottom:.4},{z:.35,y:.04,rx:.6,ry:.44,flatBottom:.4,ridge:.08},{z:.88,y:-.04,rx:.38,ry:.28,flatBottom:.45},{z:1.12,y:-.08,rx:.22,ry:.16,flatBottom:.5}],14),i.skinMat),Z(T,new ap(.24,9,6),i.beakMat,[0,-.08,1.04],[0,0,0],[1.1,.65,1]);for(let e of[-1,1])Z(T,new ap(.055,6,5),i.nostrilMat,[e*.2,-.01,.86]),Z(T,new Cu(.15,.44*p,5),i.hornMat,[e*.56,.22,.08],[-.45,0,-e*1.15]),Z(T,new Cu(.13,.38*p,5),i.hornMat,[e*.58,-.1,.14],[-.25,0,-e*1.35]);let E=new J;E.position.set(0,-.14,.24),T.add(E),Z(E,r2([{z:0,y:-.04,rx:.4,ry:.12},{z:.72,y:-.04,rx:.24,ry:.09}],10),i.skinMat),a2(T,.48,.12,.38,.09,i,y);let D=new la;D.position.set(0,.02,.9),T.add(D);let O=[{side:-1,x:-g*.68,z:h*.3,isFront:!0},{side:1,x:g*.68,z:h*.3,isFront:!0},{side:-1,x:-g*.7,z:-h*.3,isFront:!1},{side:1,x:g*.7,z:-h*.3,isFront:!1}];for(let e of O){let t=new J;t.position.set(e.x,-_*.26,e.z),S.add(t);let n=m*.52,r=m*.52;Z(t,new ap(.42,10,8),i.skinMat,[0,.1,0]),Z(t,i2([0,.14,0],[0,-n,e.isFront?-.08:.12],.38,.42,.34,.38,.27,.3,10),i.skinMat);let a=new J;a.position.set(0,-n,e.isFront?-.08:.12),t.add(a),Z(a,i2([0,.04,0],[0,-r+.12,0],.27,.3,.24,.26,.3,.32,10),i.skinMat),Z(a,new Su(.3,.34,.18,10),i.skinMat,[0,-r+.1,.04]);for(let e of[-.45,0,.45])Z(a,new ap(.08,6,5),i.hornMat,[Math.sin(e)*.3,-r+.06,.04+Math.cos(e)*.3]);x.push({hip:t,knee:a,side:e.side,isFront:e.isFront})}let k=f*.42/4,A=S;for(let e=0;e<4;e++){let t=1-e/4,n=1-(e+1)/4,r=Math.max(.15,g*.36*t),o=Math.max(.13,g*.32*n),s=new J;if(s.position.set(0,e===0?-.06:0,e===0?-h*.48:-k*.9),A.add(s),Z(s,r2([{z:-k*1.02,y:0,rx:o,ry:o*.85},{z:.14,y:0,rx:r,ry:r*.88}],12),i.skinMat),e===3){let e=a?1.28:1.05;Z(s,new ap(.46*e,12,10),i.hornMat,[-.26*e,0,-k*.92],[0,0,0],[1,.72,1.38]),Z(s,new ap(.46*e,12,10),i.hornMat,[.26*e,0,-k*.92],[0,0,0],[1,.72,1.38]),Z(s,new ap(.32*e,10,8),i.accentMat,[0,.04,-k*1.16],[0,0,0],[1.15,.68,.95])}b.push(s),A=s}return{root:n,body:r,torsoGroup:S,torsoMesh:C,neckGroup:w,headGroup:T,jawGroup:E,snoutAnchor:D,frillGroup:null,eyelids:y,tailSegments:b,legs:x,skinMats:o,baseSkinColors:s,baseRoughness:c,bumpTex:l,bumpScaleVal:u,plan:`quad_ankylo`,isQuad:!0,isAlphaVisual:!!a,baseBodyY:v,animPhase:Math.random()*Math.PI*2,breathPhase:Math.random()*Math.PI*2,breathScale:1,blinkTimer:2+Math.random()*3.5,blinkAmount:0,blinkCount:0,restBlend:0,tuckBlend:0,wetness:0}}(e,ee);let te=t?1.24:1,ne=t?1.08:1,I=e.baseHeight,re=e.baseLength,ie=s?o===`quad_stego`?I*.52:I*.48:I*.55,L=new J;L.position.set(0,ie,0),F.add(L);let R=re*(s?.44:.36),z=(s?I*.31:o===`biped_rex`?I*.23:I*.18)*ne,B=s?I*.32:o===`biped_rex`?I*.25:I*.2,ae=o===`quad_stego`?B*.32:o===`quad_para`?B*.12:0,oe=Q(L,s2([{z:-R*.58,y:B*.05,rx:z*.52,ry:B*.52,ridge:.08},{z:-R*.4,y:B*.1+ae*.52,rx:z*.9,ry:B*.9,ridge:.1},{z:-R*.18,y:B*.06+ae,rx:z*.98,ry:B*.98,ridge:.1},{z:R*.06,y:B*.02+ae*.65,rx:z*1.06,ry:B*1.08,ridge:.09},{z:R*.28,y:B*.04,rx:z*.98,ry:B*.98,ridge:.08},{z:R*.46,y:B*.08,rx:z*.78,ry:B*.8,ridge:.07},{z:R*.6,y:B*.1,rx:z*.54,ry:B*.56,ridge:.05}],18),b);if(o===`biped_carno`||o===`biped_rex`||o===`biped_theropod`||o===`quad_trike`||t){let e=o===`biped_carno`||o===`quad_trike`?[-.34,0,.34]:[-.24,.24],t=new ap(z*.075,6,5);t.scale(.85,.55,1.35);for(let n=0;n<7;n++){let r=n/6,i=-R*.38+r*R*.78,a=Math.sin(r*Math.PI)*(B*.08+ae*.5);for(let n of e)Q(L,t,S,[n*z*.85,B*(.92-Math.abs(n)*.38)+a,i],[0,0,-n*.45])}}if(t){for(let e=0;e<3;e++)Q(L,l2([z*.94,B*(.28-e*.07),R*(.24-e*.12)],[z*1.01,B*(.04-e*.07),R*(.16-e*.12)],[z*.9,B*(-.18-e*.07),R*(.06-e*.12)],.026*I*.35,.008*I*.35,6,5),k);if(o!==`quad_stego`&&o!==`biped_spino`)for(let e=0;e<7;e++){let t=e/6,n=-R*.36+t*R*.72,r=B*(.22+Math.sin(t*Math.PI)*.14);Q(L,new Cu(z*.1,r,5),C,[0,B*.98+ae*Math.sin(t*Math.PI)+r*.35,n],[-.22,0,0])}}let se=new J,ce=R*.44,le=B*.12;se.position.set(0,le,ce),L.add(se);let ue=o===`quad_para`?re*.19:o===`biped_dilo`||o===`biped_raptor`?re*.17:o===`quad_trike`?re*.1:o===`biped_rex`?re*.13:re*.15,de=o===`quad_para`?ue*.62:o===`biped_dilo`||o===`biped_raptor`?ue*.52:o===`quad_trike`?-ue*.08:o===`quad_stego`?-ue*.14:ue*.32,fe=z*(o===`biped_rex`||o===`quad_trike`?.72:.56),pe=B*(o===`biped_rex`?.74:o===`quad_trike`?.7:.58),me=fe*.64,he=pe*.66;Q(se,s2([{z:-ue*.24,y:-pe*.06,rx:fe*1.18,ry:pe*1.16,ridge:.07},{z:ue*.16,y:de*.14,rx:fe*.96,ry:pe*.96,ridge:.07},{z:ue*.52,y:de*.58,rx:(fe+me)*.5,ry:(pe+he)*.5,ridge:.06},{z:ue*.84,y:de*.94,rx:me*.98,ry:he*.98,ridge:.05},{z:ue*1.06,y:de,rx:me*.84,ry:he*.84,ridge:.04}],14),b);let ge=null;if(o===`biped_dilo`){(ge=new J).position.set(0,de*.86,ue*.82),se.add(ge);let e=I*.28*te;for(let t of[-1,1]){let n=new Sd;n.moveTo(0,0),n.bezierCurveTo(t*e*.75,e*.65,t*e*1.05,e*.1,t*e*.85,-e*.55),n.bezierCurveTo(t*e*.4,-e*.75,t*e*.12,-e*.35,0,-e*.18),n.closePath();let r=new ip(n,12),i=Q(ge,r,o2(l,.5,.05,null,{side:2}),[t*me*.4,0,0],[0,t*.25,0]);for(let n=0;n<3;n++)Q(i,new Su(.012*I,.018*I,e*.85,5),S,[t*e*.38,(1-n)*e*.25,.01],[0,0,t*(-1.15-n*.35)])}ge.scale.set(.24,.24,.24)}let _e=new J;_e.position.set(0,de,ue*.96),se.add(_e);let V=o===`biped_spino`?re*.2:o===`biped_carno`?re*.11:o===`biped_rex`?re*.18:o===`quad_trike`?re*.15:o===`quad_stego`?re*.075:o===`biped_theropod`?re*.15:o===`biped_hypsi`?re*.13:re*.135,H=o===`biped_spino`?V*.28:o===`biped_carno`?V*.72:o===`biped_rex`?V*.54:o===`quad_trike`?V*.56:o===`biped_pachy`?V*.62:V*.42,U=o===`biped_spino`?V*.22:o===`biped_carno`?V*.56:o===`biped_rex`?V*.44:o===`quad_trike`?V*.5:o===`biped_pachy`?V*.46:V*.34,ve=o===`biped_rex`?.58:o===`quad_trike`?.46:.4;Q(_e,s2([{z:-V*.18,y:H*.04,rx:U*.52,ry:H*.5,flattenBottom:.65,ridge:.07},{z:V*.12,y:H*.14,rx:U*.6,ry:H*.6,flattenBottom:.42,ridge:.11},{z:V*.4,y:H*.12,rx:U*.5,ry:H*.48,flattenBottom:.35,ridge:.1},{z:V*.74,y:H*.07,rx:U*ve*.84,ry:H*ve*.76,flattenBottom:.3,ridge:.08},{z:V*.98,y:H*.03,rx:U*ve*.56,ry:H*ve*.5,flattenBottom:.34,ridge:.04},{z:V*1.08,y:0,rx:U*.14,ry:H*.14,flattenBottom:.5,ridge:0}],14),b);for(let e of[-1,1])Q(_e,new ap(U*.28,9,7),b,[e*U*.38,-H*.03,V*.12],[0,0,0],[.65,.85,1.35]),Q(_e,new bu(H*.085,V*.24,4,7),C,[e*U*.48,H*.34,V*.28],[Math.PI/2-.16,e*.14,0]),Q(_e,new bu(H*.055,V*.58,4,7),S,[e*U*.34,-H*.04,V*.56],[Math.PI/2+.04,e*-.14,0]);let ye=new la;ye.position.set(0,H*.12,V*.84),_e.add(ye);let be=new J;be.position.set(0,-H*.08,V*.08),_e.add(be);let xe=V*.88;if(Q(be,s2([{z:-xe*.06,y:0,rx:U*.42,ry:H*.24,flattenBottom:.9,ridge:0},{z:xe*.35,y:-H*.04,rx:U*.38,ry:H*.22,flattenBottom:.9,ridge:0},{z:xe*.76,y:-H*.03,rx:U*ve*.62,ry:H*.16,flattenBottom:.9,ridge:0},{z:xe*.98,y:-H*.01,rx:U*ve*.32,ry:H*.1,flattenBottom:.9,ridge:0}],10),b),e.diet===`carnivore`){let e=o===`biped_rex`||o===`biped_spino`?8:6,t=o===`biped_rex`?H*.16:H*.12;for(let n=0;n<e;n++){let r=n/Math.max(1,e-1),i=V*(.26+r*.6),a=U*(.31-r*.14);for(let e of[-1,1])Q(_e,new Cu(t*.24,t,5),D,[e*a,-H*.09,i],[Math.PI-.12,0,0]),n%2==0&&Q(be,new Cu(t*.2,t*.65,5),D,[e*a*.84,H*.05,i-V*.08],[.1,0,0])}}else Q(_e,l2([0,H*.04,V*.88],[0,H*.01,V*1.08],[0,-H*.16,V*1.12],U*.24,U*.05,6,8),T);e.diet===`carnivore`&&Q(be,new ap(U*.26,8,6),O,[0,H*.04,xe*.42],[0,0,0],[.85,.26,1.85]);let Se=Math.max(.016,U*.068);for(let e of[-1,1])Q(_e,new ap(Se*1.35,7,6),S,[e*U*.22,H*.14,V*.84],[0,e*.25,0],[.75,.65,1.35]),Q(_e,new ap(Se*.82,6,5),M,[e*U*.24,H*.135,V*.865],[0,e*.25,0],[.65,.55,1.25]);let Ce=Math.max(.036,H*.122),we=H*.22,Te=V*.26,Ee=U*.48,et=[],tt=new ap(Ce,12,10),W=new ap(Ce*1.14,10,8,0,Math.PI*2,0,Math.PI*.56);for(let e of[-1,1]){Q(_e,new ap(Ce*1.28,8,6),A,[Ee*.93*e,we,Te]);let t=Q(_e,tt,j,[e*Ee,we,Te+Ce*.14],[0,e>0?0:Math.PI,0]),n=new J;n.position.set(e*Ee,we,Te+Ce*.14);let r=new rl(W,b);r.rotation.z=e*-.15,n.add(r),n.rotation.z=e*.72,_e.add(n),et.push({pivot:n,side:e,eyeMesh:t})}if(o===`quad_trike`){let e=U*2.55*(t?1.14:1),n=I*.4*(t?1.12:1),r=function(e,t,n){let r=new Sd;r.moveTo(0,-t*.36),r.bezierCurveTo(e*.42,-t*.34,e*.55,t*.05,e*.48,t*.42),r.bezierCurveTo(e*.4,t*.72,e*.14,t*.74,0,t*.62),r.bezierCurveTo(-e*.14,t*.74,-e*.4,t*.72,-e*.48,t*.42),r.bezierCurveTo(-e*.55,t*.05,-e*.42,-t*.34,0,-t*.36);let i=new ep(r,{depth:Math.max(.08,e*.065),bevelEnabled:!0,bevelThickness:Math.max(.04,e*.03),bevelSize:Math.max(.04,e*.025),bevelSegments:3,curveSegments:14}),a=i.attributes.position;for(let r=0;r<a.count;r++){let i=a.getX(r),o=a.getY(r),s=a.getZ(r),c=i/(e*.5),l=(o+t*.1)/(t*.8),u=-(c*c)*n*.85-Math.max(0,l)*n*.35;a.setZ(r,s+u)}return i.computeVertexNormals(),i}(e,n,e*.22),i=new J;i.position.set(0,H*.28,-V*.06),i.rotation.x=-.62,_e.add(i),Q(i,r,b);for(let t of[-1,1])Q(i,new ap(e*.12,10,8),C,[t*e*.23,n*.3,e*.04],[0,0,0],[1.1,1.35,.22]);for(let r=0;r<9;r++){let a=r/8*2-1,o=a*1.25,s=Math.sin(o)*e*.49,c=Math.cos(o)*n*.56+n*.12-(1-Math.abs(a))*n*.04,l=-(Math.sin(o)*Math.sin(o))*e*.18,u=e*(t?.13:.1);Q(i,new Cu(u*.38,u,6),w,[s,c,l],[-.18,0,-o*.85])}let a=V*1.18*te,o=U*.135;for(let e of[-1,1])Q(_e,l2([e*U*.34,H*.34,V*.22],[e*U*.52,H*.62,V*.22+a*.56],[e*U*.38,H*.72,V*.22+a],o,o*.08,10,8),w);Q(_e,l2([0,H*.2,V*.76],[0,H*.44,V*.88],[0,H*.62*te,V*.94],U*.11,U*.02,8,7),w)}else if(o===`biped_dilo`){let e=H*.62*te,t=new Sd;t.moveTo(0,0),t.quadraticCurveTo(V*.34,e*1.35,V*.76,e*.45),t.lineTo(V*.74,0),t.closePath();let n=new ep(t,{depth:U*.08,bevelEnabled:!0,bevelThickness:U*.02,bevelSize:U*.02,bevelSegments:2});n.rotateY(-Math.PI/2);for(let e of[-1,1])Q(_e,n,C,[e*U*.19,H*.34,V*.14],[0,0,e*-.14])}else if(o===`biped_theropod`){let e=H*.38*te;for(let t of[-1,1])Q(_e,l2([t*U*.36,H*.38,V*.24],[t*U*.44,H*.38+e*.65,V*.3],[t*U*.38,H*.38+e,V*.18],U*.13,U*.02,7,6),C)}else if(o===`biped_rex`)for(let e of[-1,1])Q(_e,new bu(U*.1,V*.22,4,8),t?C:S,[e*U*.38,H*.42,V*.26],[Math.PI/2-.18,e*.12,0]);else if(o===`biped_raptor`){for(let e=0;e<6;e++){let t=(e/5-.5)*Math.PI*.9,n=new Cu(U*.11,V*.34,4);n.scale(.25,1,.75),Q(_e,n,e%2==0?C:S,[Math.sin(t)*U*.44,-H*.04+Math.cos(t)*H*.18,-V*.08],[-.85,t*.3,-Math.sin(t)*.4])}for(let e=0;e<5;e++)Q(_e,new Cu(U*.08,V*.36*te,5),e%2==0?C:S,[0,H*.42-e*H*.04,V*(.14-e*.08)],[-1.05-e*.08,0,0],[.45,1,1])}else if(o===`biped_pachy`){let e=o2(t?a.alphaAccent:a.accent,.24,.12),n=U*.56*te;Q(_e,new ap(n,14,12),e,[0,H*.4,V*.24],[0,0,0],[.95,.78,1.18]);for(let e=0;e<8;e++){let t=e/8*Math.PI*2;Q(_e,new Cu(n*.14,n*.34,5),w,[Math.cos(t)*n*.88,H*.26,V*.22+Math.sin(t)*n*1],[Math.sin(t)*.65,0,-Math.cos(t)*.65])}}else if(o===`quad_para`){let e=V*1.28*te;Q(_e,l2([0,H*.34,V*.36],[0,H*.72,-e*.28],[0,H*.68,-e*.85],U*.22,U*.09,10,8),C)}else if(o===`biped_spino`){let e=I*.54*(t?1.15:1),n=R*1.18,r=new Sd;r.moveTo(-n*.52,0),r.bezierCurveTo(-n*.48,e*.92,-n*.08,e*1.08,n*.08,e*1.04),r.bezierCurveTo(n*.34,e*.95,n*.48,e*.58,n*.5,0),r.closePath();let i=new ep(r,{depth:.14,bevelEnabled:!0,bevelThickness:.04,bevelSize:.04,bevelSegments:2});i.translate(0,0,-.07),Q(L,i,C,[0,B*.68,-R*.04],[0,Math.PI/2,0]);for(let t=0;t<9;t++){let r=t/8,i=-n*.44+r*n*.88,a=e*(.55+Math.sin(r*Math.PI)*.48);Q(L,new Su(.04,.07,a,6),S,[0,B*.68+a*.5,i])}Q(_e,new Cu(U*.18,H*.42*te,5),C,[0,H*.58,V*.32],[.25,0,0])}else if(o===`biped_carno`){let e=H*.54*te;for(let t of[-1,1])Q(_e,l2([t*U*.44,H*.34,V*.18],[t*(U*.78+e*.36),H*.54+e*.22,V*.24],[t*(U*.92+e*.48),H*.76+e*.42,V*.32],U*.25,.03,8,7),w)}else if(o===`quad_stego`)for(let e=0;e<10;e++){let t=e/9,n=e%2==0?1:-1,r=-R*.48+t*R*1.02,i=Math.sin(t*Math.PI)*ae,a=(.55+Math.sin(t*Math.PI)*.58)*I*.24*te;Q(L,u2(a*.85,a,a*.12),e%2==0?C:w,[n*z*.22,B*.84+i,r],[0,0,n*-.14])}let nt=[],rt=re*(s?.39:.48),it=L,G=[[z*.56,B*.58],[z*.42,B*.44],[z*.3,B*.31],[z*.19,B*.2],[z*.1,B*.11],[z*.025,B*.025]];for(let e=0;e<5;e++){let t=rt/5,n=new J;e===0?n.position.set(0,B*.08,-R*.48):n.position.set(0,0,-(rt/5)*.92),it.add(n);let[r,i]=G[e],[a,s]=G[e+1];if(Q(n,s2([{z:t*.14,y:0,rx:r*1.03,ry:i*1.03,ridge:.05},{z:-t*.35,y:0,rx:r*.72+a*.28,ry:i*.72+s*.28,ridge:.05},{z:-t*.78,y:0,rx:r*.26+a*.74,ry:i*.26+s*.74,ridge:.04},{z:-t*1.04,y:0,rx:a,ry:s,ridge:.03}],10),b),o===`quad_stego`){if(e<=1){let a=I*(.14-e*.04)*te;Q(n,u2(a*.8,a,a*.12),C,[(e%2?1:-1)*r*.25,i*.85,-t*.45])}if(e>=3){let e=I*.28*te;for(let a of[-1,1])Q(n,new Cu(e*.11,e,6),w,[a*(r+e*.32),i*.35,-t*.5],[.25,0,a*-1.18])}}if(o===`biped_raptor`&&e===4){t*.95*te;for(let e of[-1,1])for(let i=0;i<5;i++){let a=i/4,o=t*(.55+Math.sin(a*Math.PI)*.48)*te,s=new Cu(t*.14,o,5);s.scale(1,1,.22),s.translate(0,o*.5,0),Q(n,s,i%2==0?C:S,[e*r*.4,0,-t*(.15+a*.8)],[Math.PI/2,0,e*(-.52-a*.28)])}}if(o===`biped_spino`&&e>=1){let r=(i+s)*(1.25+(e===2||e===3?.55:.15));Q(n,new yu(.08,r,t*1.04),C,[0,i*.65+r*.22,-t*.48]),Q(n,new yu(.07,r*.55,t*1.02),S,[0,-i*.58-r*.1,-t*.48])}nt.push(n),it=n}let at=[];function ot(e,t,n){let r=new J;r.position.set(t,-B*.04,n),L.add(r);let i=ie-B*.04,a=z*(o===`biped_rex`?.66:o===`biped_theropod`||o===`biped_spino`?.6:.55),s=-i*.44,c=i*.15;Q(r,c2([-e*a*.14,a*.34,-a*.14],[0,s,c],a*.88,a*1.24,a*.9,a*1.26,a*.5,a*.6,12),b),Q(r,new ap(a*.88,12,10),b,[-e*a*.14,a*.16,-a*.1],null,[.92,1.08,1.28]);let l=new J;l.position.set(0,s,c),r.add(l);let u=-i*.33,d=-i*.19,f=-i*.56,p=i*.02;Q(l,c2([0,.04,0],[0,u,d],a*.5,a*.58,a*.44,a*.52,a*.28,a*.3,12),b),Q(l,new ap(a*.28,9,7),b,[0,u,d]),Q(l,c2([0,u,d],[0,f+a*.18,p],a*.27,a*.29,a*.24,a*.26,a*.32,a*.35,10),b),Q(l,new ap(a*.3,9,7),b,[0,f+a*.14,p],null,[1.1,.65,1.2]),Q(l,new Cu(a*.08,a*.34,5),E,[0,f+a*.26,p-a*.24],[-Math.PI*.65,0,0]);let m=f+a*.13,h=a*1.18;for(let t of[-1,0,1]){let n=t*.34,r=t===0?h*1.2:h*.9;Q(l,new bu(a*.12,r*.65,4,6),b,[Math.sin(n)*r*.35,m,p+Math.cos(n)*r*.42],[Math.PI/2,n,0]),o===`biped_raptor`&&t===-e?Q(l,l2([Math.sin(n)*r*.52,m+a*.08,p+Math.cos(n)*r*.66],[Math.sin(n)*r*.62,m+a*.52,p+Math.cos(n)*r*1.05],[Math.sin(n)*r*.58,m+a*.04,p+Math.cos(n)*r*1.28],a*.13,a*.015,8,6),E):Q(l,new Cu(a*.1,r*.4,5),E,[Math.sin(n)*r*.72,m-a*.02,p+Math.cos(n)*r*.9],[Math.PI/2+.25,n,0])}return{hip:r,knee:l}}function st(e,t,n){let r=new J;r.position.set(t*.88,-B*.08,n),L.add(r);let i=o===`biped_carno`?I*.085:o===`biped_spino`?I*.34:o===`biped_rex`?I*.13:o===`biped_raptor`?I*.3:o===`biped_theropod`?I*.24:I*.2,a=i*(o===`biped_rex`?.17:.13);Q(r,new bu(a,i*.4,4,7),b,[0,-i*.2,i*.04],[.35,0,0]);let s=new J;if(s.position.set(0,-i*.42,i*.14),r.add(s),Q(s,new bu(a*.78,i*.42,4,7),S,[0,-i*.12,i*.2],[1.18,Math.PI,0]),o===`biped_raptor`)for(let t=0;t<5;t++){let n=t/4,r=i*(.34+Math.sin(n*Math.PI)*.22),o=new Cu(a*.65,r,4);o.scale(.16,1,.75),o.translate(0,-r*.5,0),Q(s,o,t%2==0?S:C,[e*a*.42,-i*.1,i*(.02+n*.24)],[-.35-n*.18,0,e*.12])}let c=o===`biped_rex`?[-.2,.2]:[-.35,0,.35];for(let e of c)Q(s,new Cu(a*.38,i*.24,5),E,[e*a*1.3,-i*.22,i*.42],[Math.PI*.72,e*.3,0]);return{hip:r,knee:s}}function ct(e,t,n){let r=new J,i=n&&o===`quad_stego`?-B*.12:-B*.04;r.position.set(e,i,t),L.add(r);let a=ie+i,s=z*(n?.44:.54),c=-a*.46,l=n?-a*.07:a*.1;Q(r,c2([0,s*.34,0],[0,c,l],s*.96,s*1.14,s*.9,s*1.04,s*.66,s*.72,12),b),Q(r,new ap(s*.94,12,10),b,[0,s*.18,0],null,[.95,1.1,1.18]);let u=new J;u.position.set(0,c,l),r.add(u);let d=-(a+c);Q(u,c2([0,0,0],[0,d+s*.22,-l*.35],s*.6,s*.66,s*.54,s*.58,s*.62,s*.66,10),b),Q(u,new Su(s*.6,s*.68,s*.34,10),b,[0,d+s*.17,-l*.35+s*.06]);for(let e=-1;e<=1;e++)Q(u,new yu(s*.26,s*.22,s*.22),w,[e*s*.36,d+s*.12,-l*.35+s*.58],[.15,e*.25,0]);return{hip:r,knee:u}}if(s){let e=ct(-z*.72,-R*.3,!1),t=ct(z*.72,-R*.3,!1),n=ct(-z*.74,R*.32,!0),r=ct(z*.74,R*.32,!0);at.push(e,t,n,r)}else{let e=ot(-1,-z*.68,-R*.14),t=ot(1,z*.68,-R*.14),n=st(-1,-z*.72,R*.36),r=st(1,z*.72,R*.36);at.push(e,t,n,r)}return{root:i,body:F,torsoGroup:L,torsoMesh:oe,neckGroup:se,headGroup:_e,jawGroup:be,snoutAnchor:ye,frillGroup:ge,eyelids:et,tailSegments:nt,legs:at,skinMats:N,baseSkinColors:P,baseRoughness:v,bumpTex:f,bumpScaleVal:y,plan:o,isQuad:s,isAlphaVisual:!!t,baseBodyY:ie,animPhase:Math.random()*Math.PI*2,breathPhase:Math.random()*Math.PI*2,breathScale:1,blinkTimer:1.4+Math.random()*3.2,blinkAmount:0,blinkCount:0,restBlend:0,wetness:0}}var f2=new q;function p2(e){return!e||!e.root?0:(e.root.updateMatrixWorld(!0),(e.snoutAnchor||e.headGroup||e.torsoGroup||e.root).getWorldPosition(f2),f2.y)}function m2(e,t){if(e&&e.skinMats)for(let n=0;n<e.skinMats.length;n++){let r=e.skinMats[n],i=t?e.bumpTex:null;r.bumpMap!==i&&(r.bumpMap=i,r.bumpScale=n===0?e.bumpScaleVal:e.bumpScaleVal*.8,r.needsUpdate=!0)}}function h2(e,t,n=!0){if(!e||!e.skinMats)return;let r=n?Math.max(0,Math.min(1,t)):0;if(Math.abs((e.wetness||0)-r)<.015)return;e.wetness=r;let i=1-r*.24;for(let t=0;t<e.skinMats.length;t++){let n=e.skinMats[t],a=e.baseSkinColors[t];n.color.setRGB(a.r*i,a.g*i,a.b*i),n.roughness=(t===0?e.baseRoughness:.7)*(1-r*.58)+.14*r}}function g2(e,t,n){let r=t.speed||0,i=Math.max(1,t.maxSpeed||10),a=Math.min(1.45,r/i),o=t.brokenLeg>0?.55:0,s=e.plan||`biped_theropod`,c=s===`biped_raptor`||s===`biped_dilo`||s===`biped_hypsi`||s===`biped_carno`,l=s===`biped_rex`||s===`quad_trike`||s===`quad_stego`||s===`quad_ankylo`||s===`quad_sauropod_tall`||s===`quad_sauropod_bulk`;if(s===`snake_boa`&&e.snakeSegments){let r=t.swimming?1.55:1,i=(1.6+a*6.8)*r;e.animPhase+=n*i,e.breathPhase=(e.breathPhase||0)+n*1.9,e.breathScale=1+Math.sin(e.breathPhase)*.025;let o=e.animPhase;if(e.eyelids&&e.eyelids.length){e.blinkTimer-=n,e.blinkTimer<=0?e.blinkTimer>-.18?e.blinkAmount=Math.sin(Math.min(1,-e.blinkTimer/.18)*Math.PI):(e.blinkAmount=0,e.blinkCount=(e.blinkCount||0)+1,e.blinkTimer=2.4+Math.random()*3.4):e.blinkAmount=t.resting?.7:0;for(let t of e.eyelids)t.pivot.rotation.z=t.side*(.72+-.9*e.blinkAmount)}if(e.tongueGroup){let t=Math.sin(e.breathPhase*3.5)>.72?1:.08;e.tongueGroup.scale.set(1,1,t),e.tongueGroup.rotation.x=Math.sin(e.breathPhase*18)*.18}let s=!!t.constricting,c=t.attackTimer>0?-.25*Math.sin(t.attackTimer*Math.PI*3):0;e.neckGroup.rotation.x=(s?-.18:t.swimming?-.06:-.1)+c,e.jawGroup.rotation.x=t.attackTimer>0?.65*Math.sin(t.attackTimer*Math.PI*2.5):.04;let l=e.snakeSegments;for(let e=0;e<l.length;e++)if(s)l[e].rotation.y=.42+Math.sin(o*1.4-e*.5)*.08,l[e].rotation.x=e<4?-.05:.02;else if(t.resting)l[e].rotation.y=.36*(e<9?1:.65),l[e].rotation.x=0;else{let n=(.14+a*.36)*(t.swimming?1.2:1);l[e].rotation.y=Math.sin(o-e*.72)*n,l[e].rotation.x=t.swimming?Math.cos(o*.6-e*.5)*.04:0}return}if(s===`flyer_quetz`&&e.wings){let r=!!t.flying;e.flyBlend=(e.flyBlend||0)+(+!!r-(e.flyBlend||0))*Math.min(1,n*6.5);let i=e.flyBlend;e.animPhase+=n*(r?4.2:2.4+a*7.2),e.breathPhase=(e.breathPhase||0)+n*(r?3.2:2),e.breathScale=1+Math.sin(e.breathPhase)*.025;let o=e.animPhase;if(e.eyelids&&e.eyelids.length){e.blinkTimer-=n,e.blinkTimer<=0?e.blinkTimer>-.18?e.blinkAmount=Math.sin(Math.min(1,-e.blinkTimer/.18)*Math.PI):(e.blinkAmount=0,e.blinkCount=(e.blinkCount||0)+1,e.blinkTimer=2.2+Math.random()*3):e.blinkAmount=t.resting?.7:0;for(let t of e.eyelids)t.pivot.rotation.z=t.side*(.72+-.9*e.blinkAmount)}e.torsoGroup.rotation.x=-.28*(1-i)+(t.flightPitch||0)*i,e.torsoGroup.rotation.z=(t.flightBank||0)*i,e.torsoGroup.position.y=e.baseBodyY*(1-(t.resting&&!r?.45:0)),e.neckGroup.rotation.x=(r?.46:-.05)+(t.attackTimer>0?.35:0),e.headGroup.rotation.x=r?-.32:.12,e.jawGroup.rotation.x=t.attackTimer>0?.45:t.callTimer>0?.35:.03;let s=(t.flapTimer||0)>0?Math.sin(t.flapTimer*Math.PI*5)*.68:Math.sin(o*.9)*.08;for(let t of[`left`,`right`]){let n=e.wings[t],r=n.side,c=-r*1.12,l=r*.35+Math.sin(o+(r>0?Math.PI:0))*.25*a,u=r*2.15,d=r*s,f=r*(s*.45-.06);n.shoulder.rotation.z=c*(1-i)+d*i,n.shoulder.rotation.y=l*(1-i)+0*i,n.elbow.rotation.z=u*(1-i)+f*i}let[c,l]=e.legs;c&&l&&(c.hip.rotation.x=Math.sin(o)*.45*a*(1-i)+-1.15*i,l.hip.rotation.x=Math.sin(o+Math.PI)*.45*a*(1-i)+-1.15*i,c.knee.rotation.x=.25*(1-i)+.35*i,l.knee.rotation.x=.25*(1-i)+.35*i);return}let u=c?2.8+a*10.2:l?1.7+a*6.2:2.2+a*8;e.animPhase+=n*u*(1-o*.22);let d=e.animPhase,f=t.resting?1.45:2.1+a*2.8;e.breathPhase=(e.breathPhase||0)+n*f;let p=t.resting?.036:.024+a*.014,m=Math.sin(e.breathPhase)*p;if(e.breathScale=1+m,e.torsoGroup.scale.set(1+m,1+m*.72,1+m*.15),e.eyelids&&e.eyelids.length){if(e.blinkTimer-=n,e.blinkTimer<=0){if(e.blinkTimer>-.18){let t=Math.min(1,-e.blinkTimer/.18);e.blinkAmount=Math.sin(t*Math.PI)}else e.blinkAmount=0,e.blinkCount=(e.blinkCount||0)+1,e.blinkTimer=2.2+Math.random()*3.2}else e.blinkAmount=t.resting?.72:0;for(let t of e.eyelids){let n=t.side*.72,r=t.side*-.18;t.pivot.rotation.z=n+(r-n)*e.blinkAmount}}let h=+!!t.resting;e.restBlend=(e.restBlend||0)+(h-(e.restBlend||0))*Math.min(1,n*4.5);let g=e.restBlend,_=+!!t.tucked;e.tuckBlend=(e.tuckBlend||0)+(_-(e.tuckBlend||0))*Math.min(1,n*6.5);let v=e.tuckBlend,y=e.baseBodyY*(1-g*.54-v*.42);e.torsoGroup.position.y+=(y-e.torsoGroup.position.y)*Math.min(1,n*8);let b=0;a>.04&&g<.7&&(b=Math.abs(Math.sin(d))*(c?.19:l?.15:.13)*a*(1-g),o>0&&(b-=Math.max(0,Math.sin(d))*.14*o)),e.body.position.y=b;let x=Math.sin(e.breathPhase*.35)*.014,S=l?.062:c?.034:.04,C=t.swimming?Math.sin(d*.8)*.045:0,w=o>0?Math.sin(d)*.16+.05:t.swimming?C:Math.sin(d)*S*a*(1-g)+x;e.torsoGroup.rotation.z+=(w-e.torsoGroup.rotation.z)*Math.min(1,n*10);let T=l?.075:c?.035:.05,E=t.swimming?0:Math.sin(d)*T*a*(1-g);e.torsoGroup.position.x+=(E-e.torsoGroup.position.x)*Math.min(1,n*9);let D=t.swimming?Math.sin(d*.8)*.05:-Math.sin(d)*(l?.045:.03)*a*(1-g);e.torsoGroup.rotation.y+=(D-e.torsoGroup.rotation.y)*Math.min(1,n*9);let O=(t.stompTimer||0)>0?-.34*Math.sin(t.stompTimer*Math.PI*2.2):0,k=t.swimming?s===`biped_spino`?.16:.1:0,A=g*.06+O+k+(c?a*.11*(1-g):a*.03*(1-g));e.torsoGroup.rotation.x+=(A-e.torsoGroup.rotation.x)*Math.min(1,n*8);let j=(t.grazeTimer||0)>0||(t.eatTimer||0)>0||(t.drinkTimer||0)>0,M=g*.34,N=g*.12,P=Math.sin(d*.36)*.07,F=0;if(j)M=.78+Math.sin(d*2.4)*.11,N=.24+Math.cos(d*2.4)*.08,P=Math.sin(d*1.1)*.09;else if(t.attackTimer>0)M=.34*Math.sin(t.attackTimer*Math.PI*3),N=-.14;else if(t.callTimer>0)M=-.34,N=-.22;else if(t.challengeDisplay)M=-.22+Math.sin(d*2.5)*.16,P=Math.sin(d*1.8)*.24;else if(a<.22){let t=e.breathPhase*.55;P=Math.sin(t*.65)*.18+Math.sin(t*1.37)*.09,F=Math.sin(t*.92+.8)*.22,N=Math.sin(t*.58+1.4)*.1}else t.swimming&&!t.headSubmerged?(M=-.26,N=.18,P=-e.torsoGroup.rotation.y*.8):t.wading?(M=-.14,N=.08,P=-e.torsoGroup.rotation.y*.7):(M=-A*.55,N=(c?-Math.sin(d*2)*.05:-Math.sin(d*2)*.025)*a-A*.35,P=-D*.85);e.neckGroup.rotation.x+=(M-e.neckGroup.rotation.x)*Math.min(1,n*9),e.neckGroup.rotation.y+=(P-e.neckGroup.rotation.y)*Math.min(1,n*7),e.neckGroup.rotation.z+=(-w*.55-e.neckGroup.rotation.z)*Math.min(1,n*8),e.headGroup.rotation.x+=(N-e.headGroup.rotation.x)*Math.min(1,n*9),e.headGroup.rotation.y+=(F-e.headGroup.rotation.y)*Math.min(1,n*7),e.headGroup.rotation.z+=(-w*.45-e.headGroup.rotation.z)*Math.min(1,n*8);let ee=.03;if(t.callTimer>0?ee=.52+Math.sin(d*4)*.09:t.attackTimer>0?ee=.58*Math.sin(Math.min(1,t.attackTimer*2.6)*Math.PI):j&&(ee=.2+Math.abs(Math.sin(d*3.2))*.18),e.jawGroup.rotation.x+=(ee-e.jawGroup.rotation.x)*Math.min(1,n*14),e.frillGroup){let r=t.callTimer>0||t.attackTimer>0||t.challengeDisplay?1.18:.24,i=e.frillGroup.scale.x,a=i+(r-i)*Math.min(1,n*10);e.frillGroup.scale.set(a,a,a)}let te=t.swimming?.52:c?.74:l?.48:.6,ne=(t.swimming?.34+a*.32:.06+a*te)*(1-g),I=t.swimming?.68:t.wading?.72:c?.74:l?.36:.52,[re,ie,L,R]=e.legs,z=Math.sin(d)*ne*(1-o*.58),B=Math.sin(d+Math.PI)*ne,ae=Math.max(0,-Math.sin(d)*ne*I)*(1-o*.45),oe=Math.max(0,-Math.sin(d+Math.PI)*ne*I);if(re.hip.rotation.x=z*(1-g)+.92*g,ie.hip.rotation.x=B*(1-g)+.92*g,re.knee.rotation.x=ae*(1-g)+.65*g,ie.knee.rotation.x=oe*(1-g)+.65*g,e.isQuad&&L&&R){let e=Math.sin(d+Math.PI*.85)*ne*.82,t=Math.sin(d-Math.PI*.15)*ne*.82;L.hip.rotation.x=e*(1-g)+-.78*g,R.hip.rotation.x=t*(1-g)+-.78*g,L.knee.rotation.x=Math.max(0,Math.sin(d+Math.PI*.85)*ne*.35)*(1-g)+.45*g,R.knee.rotation.x=Math.max(0,Math.sin(d-Math.PI*.15)*ne*.35)*(1-g)+.45*g}else L&&R&&(L.hip.rotation.x=(.18+Math.sin(d+Math.PI)*(c?.22:.13)*a)*(1-g)+.55*g,R.hip.rotation.x=(.18+Math.sin(d)*(c?.22:.13)*a)*(1-g)+.55*g);if(e.neckSegments&&e.neckSegments.length)for(let t=0;t<e.neckSegments.length;t++){let n=e.neckSegments[t];n.rotation.y=Math.sin(d*.42-t*.45)*.075}let se=t.tailSwipeTimer>0?Math.sin(t.tailSwipeTimer*Math.PI*4)*.64:0;for(let n=0;n<e.tailSegments.length;n++){let r=e.tailSegments[n],i=g*.18,o=t.swimming?s===`biped_spino`?2.4:1.65:1,l=((c?.11:.085)+a*(c?.15:.12))*o;r.rotation.y=-Math.sin(d-n*.58)*l*(1-g*.65)+i+se*(.48+n*.18),r.rotation.x=-Math.cos(d*2-n*.45)*(.026+a*.022)*(1-g)-g*.04}}function _2(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453123;return n-Math.floor(n)}function v2(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=_2(n,r),l=_2(n+1,r),u=_2(n,r+1),d=_2(n+1,r+1);return c+(l-c)*o+(u-c)*s+(c-l-u+d)*o*s}function y2(e,t,n=4){let r=0,i=.5,a=1;for(let o=0;o<n;o++)r+=i*(v2(e*a,t*a)*2-1),a*=2.04,i*=.48;return r}function b2(e){let t=e.map(e=>e.index?e.toNonIndexed():e),n=0,r=!1;for(let e of t)n+=e.attributes.position.count,e.attributes.color&&(r=!0);let i=new Float32Array(n*3),a=new Float32Array(n*3),o=new Float32Array(n*2),s=r?new Float32Array(n*3):null,c=0;for(let e of t){e.attributes.normal||e.computeVertexNormals();let t=e.attributes.position,n=e.attributes.normal,r=e.attributes.uv,l=e.attributes.color,u=t.count;if(i.set(t.array,c*3),a.set(n.array,c*3),r&&o.set(r.array,c*2),s){if(l)s.set(l.array,c*3);else for(let e=0;e<u*3;e++)s[c*3+e]=1}c+=u,e.dispose()}let l=new ps;return l.setAttribute(`position`,new To(i,3)),l.setAttribute(`normal`,new To(a,3)),l.setAttribute(`uv`,new To(o,2)),s&&l.setAttribute(`color`,new To(s,3)),l}function x2(e,t,n,r,i=5,a=`#1f5425`,o=`#599438`){let s=new Y(a),c=new Y(o),l=new Y,u=[],d=[],f=[],p=[];for(let a=0;a<=i;a++){let o=a/i,p=o*e,m=Math.sin(o*Math.PI*.78)*n-o*o*r,h=t*Math.sin(o**.7*Math.PI)*(1-o*.15),g=h*.18;l.copy(s).lerp(c,o),u.push(-h,m-g,p,0,m,p,h,m-g,p),d.push(0,o,.5,o,1,o),f.push(l.r,l.g,l.b,l.r*.92,l.g*.95,l.b*.92,l.r,l.g,l.b)}for(let e=0;e<i;e++){let t=e*3,n=(e+1)*3;p.push(t,n,t+1,t+1,n,n+1),p.push(t+1,n+1,t+2,t+2,n+1,n+2)}let m=new ps;return m.setAttribute(`position`,new ts(u,3)),m.setAttribute(`uv`,new ts(d,2)),m.setAttribute(`color`,new ts(f,3)),m.setIndex(p),m.computeVertexNormals(),m}function S2(e=7,t=2.3,n=.62,r=0){let i=[];for(let a=0;a<e;a++){let o=a/e*Math.PI*2+a%2*.15,s=x2(t*(.85+a%3*.12),n,t*.44,t*.36,3,`#1e5224`,`#5d9c3a`);s.rotateX(-.18-a%2*.15),s.rotateY(o),s.translate(0,r,0),i.push(s)}return b2(i)}function C2(e){return Math.sin(e*.0085)*95+Math.cos(e*.0038)*42}function w2(e,t){let n=Math.hypot(e,t),r=685+Math.sin(Math.atan2(t,e)*5)*38+Math.cos(Math.atan2(t,e)*3)*24,i=14.5;if(n>r-130){let e=Math.max(0,(n-(r-130))/185);i-=e*e*32}let a=y2(e*.0028,t*.0028,4),o=y2(e*.0095+17.3,t*.0095-9.1,3),s=Math.abs(y2(e*.0045-4.2,t*.0045+8.7,2));if(i+=a*20+o*5.2+s*4.5,t<-140&&n<r-50){let n=Math.min(1,(-140-t)/280)*Math.max(0,1-Math.abs(e+90)/360),r=Math.abs(y2(e*.006,t*.006,3));i+=n*(28+r*48)}if(e<-80&&t>80&&n<r-90){let n=Math.min(1,(-80-e)/240)*Math.min(1,(t-80)/240);i=i*(1-n*.78)+(.65+o*1.1)*(n*.78)}let c=Math.hypot(e,t);if(c<120){let e=Math.max(0,1-c/120),t=e*e*(3-2*e);i=i*(1-t)+-4.8*t}if(t>-460&&t<650){let n=C2(t),r=Math.abs(e-n);if(r<52){let e=Math.max(0,1-r/52),t=e*e*(3-2*e),n=r<18?-2.8:-.6;i=Math.min(i,i*(1-t*.92)+t*.92*n)}}return i}function T2(e,t){let n=w2(e,t);return Math.max(0,0-n)}function E2(e,t){let n=w2(e,t),r=Math.hypot(e,t);return r>690&&n<0?`ocean`:r>590&&n<4.5?`beach`:Math.hypot(e,t)<96&&n<1.8?`lake`:Math.abs(e-C2(t))<36&&n<2.2?`river`:n>29?`mountains`:e<-90&&t>90&&n<6.5?`swamp`:e<60&&t<160?`jungle`:`plains`}function e4(){let e=new J,t=new gp({color:`#6b5748`,roughness:.72}),n=new gp({color:`#8f6d52`,roughness:.78,side:2}),r=new gp({color:`#c45e32`,roughness:.62}),i=new rl(new Cu(.45,2.2,6),t);i.rotation.x=Math.PI/2,e.add(i);let a=new rl(new Cu(.18,1.45,5),r);a.rotation.x=Math.PI/2,a.position.set(0,.14,1.45),e.add(a);let o=new rl(new Cu(.22,1.25,4),r);o.rotation.x=-Math.PI*.42,o.position.set(0,.36,.35),e.add(o);let s=new Sd;s.moveTo(0,.45),s.quadraticCurveTo(1.8,.65,4.2,-.1),s.quadraticCurveTo(2.2,-.65,0,-.55),s.closePath();let c=new ip(s);c.rotateX(-Math.PI/2);let l=new J,u=new rl(c,n);u.scale.x=-1,l.add(u),e.add(l);let d=new J;return d.add(new rl(c,n)),e.add(d),{group:e,leftWing:l,rightWing:d}}function t4(e=`#2ee6c5`){let t=new J,n=new gp({color:e,emissive:new Y(e).multiplyScalar(.25),roughness:.25,metalness:.4}),r=new vc({color:`#dff8ff`,transparent:!0,opacity:.58,side:2,depthWrite:!1}),i=new rl(new Su(.025,.015,.46,5),n);i.rotation.x=Math.PI/2,t.add(i);let a=new rp(.42,.1),o=new rl(a,r);o.position.set(0,.03,.04),o.rotation.x=-Math.PI/2,t.add(o);let s=new rl(a,r);return s.position.set(0,.025,-.06),s.rotation.x=-Math.PI/2,t.add(s),{group:t,w1:o,w2:s}}function n4(e=`#5d8a3c`){let t=new J,n=new gp({color:e,roughness:.72}),r=new rl(new bu(.11,.34,4,6),n);r.rotation.x=Math.PI/2,r.position.set(0,.26,0),t.add(r);let i=new rl(new Cu(.08,.24,5),n);i.rotation.x=Math.PI/2,i.position.set(0,.36,.3),t.add(i);let a=new rl(new Cu(.06,.55,5),n);return a.rotation.x=-Math.PI/2,a.position.set(0,.28,-.44),t.add(a),{group:t,tail:a}}var r4=class{constructor(e){this.scene=e,this.group=new J,this.scene.add(this.group),this.enabled=!0,this.pterosaurs=[],this.dragonflies=[],this.compies=[],this.fishRipples=[],this.fishTimer=1.2,this._initPterosaurs(),this._initDragonflies(),this._initCompies()}_initPterosaurs(){for(let e=0;e<8;e++){let t=e4(),n=.85+e%3*.28;t.group.scale.setScalar(n),this.group.add(t.group),this.pterosaurs.push({...t,angle:e/8*Math.PI*2,radius:42+e%4*26,altitude:34+e%3*14,speed:.14+e%3*.04,flapPhase:e*1.3,centerX:(e-3.5)*38,centerZ:(e%3-1)*48})}}_initDragonflies(){let e=[`#2ee6c5`,`#3bc4f5`,`#9ee638`,`#f5b83b`];for(let t=0;t<16;t++){let n=t4(e[t%e.length]);n.group.scale.setScalar(1.35),this.group.add(n.group),this.dragonflies.push({...n,x:(Math.random()-.5)*60,y:1.2,z:(Math.random()-.5)*60,phase:Math.random()*Math.PI*2,hoverTimer:.5+Math.random()*2,vx:0,vz:0})}}_initCompies(){let e=[`#5d8a3c`,`#7c6b3d`,`#4c7a48`,`#8c5e35`];for(let t=0;t<10;t++){let n=n4(e[t%e.length]);this.group.add(n.group);let r=t/10*Math.PI*2,i=18+Math.random()*32,a=Math.cos(r)*i,o=Math.sin(r)*i;this.compies.push({...n,x:a,z:o,yaw:Math.random()*Math.PI*2,speed:0,scurryTimer:0,hopPhase:Math.random()*Math.PI*2})}}setEnabled(e){this.enabled=!!e,this.group.visible=this.enabled}_spawnFishRipple(e,t){let n=new vc({map:t2(),transparent:!0,opacity:.65,depthWrite:!1}),r=new rl(new rp(1.4,1.4),n);r.rotation.x=-Math.PI/2,r.position.set(e,.05,t),this.group.add(r),this.fishRipples.push({mesh:r,life:1.8,maxLife:1.8})}update(e,t,n,r){if(!this.enabled||!t)return;let i=n<5.5||n>19.5,a=r===`storm`;for(let n of this.pterosaurs){n.angle+=e*n.speed,n.flapPhase+=e*(a?4.8:2.6);let r=t.x-n.centerX,o=t.z-n.centerZ;r*r+o*o>48400&&(n.centerX=t.x+(Math.random()-.5)*90,n.centerZ=t.z+(Math.random()-.5)*90);let s=n.centerX+Math.cos(n.angle)*n.radius,c=n.centerZ+Math.sin(n.angle)*n.radius,l=n.altitude+Math.sin(n.angle*2)*3.5;n.group.position.set(s,l,c),n.group.rotation.y=-n.angle,n.group.rotation.z=.22;let u=Math.sin(n.flapPhase)*.42;n.leftWing.rotation.z=u,n.rightWing.rotation.z=-u,n.group.visible=!i}for(let n of this.dragonflies){n.phase+=e*38,n.hoverTimer-=e;let r=n.x-t.x,o=n.z-t.z;if(r*r+o*o>3364){let e=t.x+(Math.random()-.5)*44,r=t.z+(Math.random()-.5)*44;for(let n=0;n<5;n++){let n=t.x+(Math.random()-.5)*48,i=t.z+(Math.random()-.5)*48,a=T2(n,i),o=E2(n,i);if(a>.05||o===`river`||o===`lake`||o===`swamp`){e=n,r=i;break}}n.x=e,n.z=r}if(n.hoverTimer<=0){n.hoverTimer=.6+Math.random()*1.6;let e=Math.random()*Math.PI*2,t=Math.random()<.45?.3:2.8+Math.random()*3.8;n.vx=Math.cos(e)*t,n.vz=Math.sin(e)*t}n.x+=n.vx*e,n.z+=n.vz*e,n.y=Math.max(0,w2(n.x,n.z))+.9+Math.sin(n.phase*.14)*.45,n.group.position.set(n.x,n.y,n.z),Math.abs(n.vx)+Math.abs(n.vz)>.4&&(n.group.rotation.y=Math.atan2(n.vx,n.vz));let s=Math.sin(n.phase)*.52;n.w1.rotation.z=s,n.w2.rotation.z=-s,n.group.visible=!i&&!a}for(let n of this.compies){let r=n.x-t.x,i=n.z-t.z,a=r*r+i*i;if(a>4624){let e=Math.random()*Math.PI*2;n.x=t.x+Math.cos(e)*(24+Math.random()*24),n.z=t.z+Math.sin(e)*(24+Math.random()*24),n.speed=0}if(a<256&&a>.01){let e=Math.sqrt(a);n.yaw=Math.atan2(r/e,i/e)+(Math.random()-.5)*.25,n.speed=8.5,n.scurryTimer=1.8}else n.scurryTimer>0?n.scurryTimer-=e:(n.speed=Math.max(0,n.speed-e*6),Math.random()<e*.4&&(n.yaw+=(Math.random()-.5)*2.2,n.speed=2.2));let o=n.x+Math.sin(n.yaw)*n.speed*e,s=n.z+Math.cos(n.yaw)*n.speed*e,c=w2(o,s);if(c>.25){n.x=o,n.z=s,n.hopPhase+=e*(4+n.speed*3.2);let t=n.speed>.5?Math.abs(Math.sin(n.hopPhase))*.22:0;n.group.position.set(n.x,c+t,n.z),n.group.rotation.y=n.yaw,n.tail.rotation.y=Math.sin(n.hopPhase)*.35,n.group.visible=!0}else n.yaw+=Math.PI*.7,n.group.visible=!1}if(this.fishTimer-=e,this.fishTimer<=0){this.fishTimer=1.1+Math.random()*1.8;for(let e=0;e<6;e++){let e=t.x+(Math.random()-.5)*54,n=t.z+(Math.random()-.5)*54;if(T2(e,n)>.45){this._spawnFishRipple(e,n);break}}}for(let t=this.fishRipples.length-1;t>=0;t--){let n=this.fishRipples[t];if(n.life-=e,n.life<=0)this.group.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose(),this.fishRipples.splice(t,1);else{let e=1-n.life/n.maxLife,t=.6+e*3.2;n.mesh.scale.set(t,t,1),n.mesh.material.opacity=(1-e)*.58}}}},i4=class{constructor(){this.ctx=null,this.master=null,this.sfxGain=null,this.ambGain=null,this.rainNode=null,this.rainGain=null,this.windNode=null,this.windFilter=null,this.windGain=null,this.noiseBuf=null,this.muted=!1,this.opts={masterVolume:.75,sfxVolume:.85,ambientVolume:.65},this.insectTimer=1.2,this.distantCallTimer=7,this.thunderTimer=12}unlock(){try{if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.master=this.ctx.createGain(),this.sfxGain=this.ctx.createGain(),this.ambGain=this.ctx.createGain(),this.sfxGain.connect(this.master),this.ambGain.connect(this.master),this.master.connect(this.ctx.destination),this.applyVolumes(this.opts),this._initNoiseLoops()}this.ctx.state===`suspended`&&this.ctx.resume().catch(()=>{})}catch{}}applyVolumes(e){if(this.opts={...this.opts,...e},!this.ctx||!this.master)return;let t=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.muted?0:this.opts.masterVolume??.75,t,.05),this.sfxGain.gain.setTargetAtTime(this.opts.sfxVolume??.85,t,.05),this.ambGain.gain.setTargetAtTime(this.opts.ambientVolume??.65,t,.05)}_initNoiseLoops(){if(!this.ctx)return;let e=this.ctx.sampleRate*2,t=this.ctx.createBuffer(1,e,this.ctx.sampleRate),n=t.getChannelData(0);for(let t=0;t<e;t++)n[t]=(Math.random()*2-1)*.45;this.noiseBuf=t;let r=this.ctx.createBufferSource();r.buffer=t,r.loop=!0;let i=this.ctx.createBiquadFilter();i.type=`bandpass`,i.frequency.value=1250,i.Q.value=.65,this.rainGain=this.ctx.createGain(),this.rainGain.gain.value=0,r.connect(i),i.connect(this.rainGain),this.rainGain.connect(this.ambGain),r.start(),this.rainNode=r;let a=this.ctx.createBufferSource();a.buffer=t,a.loop=!0,this.windFilter=this.ctx.createBiquadFilter(),this.windFilter.type=`bandpass`,this.windFilter.frequency.value=340,this.windFilter.Q.value=2.2,this.windGain=this.ctx.createGain(),this.windGain.gain.value=.04,a.connect(this.windFilter),this.windFilter.connect(this.windGain),this.windGain.connect(this.ambGain),a.start(),this.windNode=a}setWeatherIntensity(e=0,t=`jungle`){if(!this.ctx)return;let n=this.ctx.currentTime;if(this.rainGain&&this.rainGain.gain.setTargetAtTime(Math.max(0,Math.min(.28,e*.24)),n,.5),this.windGain&&this.windFilter){let r=t===`mountains`||t===`beach`?.055:0,i=Math.min(.24,.032+e*.14+r);this.windGain.gain.setTargetAtTime(i,n,.6),this.windFilter.frequency.setTargetAtTime(260+e*380+(t===`mountains`?140:0),n,.8)}}updateAmbience(e,{timeOfDay:t=10,weather:n=`clear`,biome:r=`jungle`}={}){if(!this.ctx||!this.ambGain||this.ctx.state!==`running`)return;let i=t<5.5||t>19.2,a=n===`rain`||n===`storm`;this.insectTimer-=e,this.insectTimer<=0&&(this.insectTimer=i?1.4+Math.random()*2.2:2.2+Math.random()*3.4,a||(i?this._playNightCricketOrFrog(r===`swamp`||r===`river`):this._playDayCicada())),this.distantCallTimer-=e,this.distantCallTimer<=0&&(this.distantCallTimer=11+Math.random()*14,this._playDistantDinoCall(i)),n===`storm`&&(this.thunderTimer-=e,this.thunderTimer<=0&&(this.thunderTimer=9+Math.random()*14,this.playThunder()))}_playDayCicada(){if(!this.ctx||!this.ambGain)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createOscillator(),r=this.ctx.createGain(),i=this.ctx.createGain();t.type=`triangle`,t.frequency.setValueAtTime(3600+Math.random()*900,e),n.frequency.value=18+Math.random()*10,r.gain.value=260,n.connect(r),r.connect(t.frequency),i.gain.setValueAtTime(1e-4,e),i.gain.linearRampToValueAtTime(.022,e+.18),i.gain.exponentialRampToValueAtTime(1e-4,e+.95),t.connect(i),i.connect(this.ambGain),t.start(e),n.start(e),t.stop(e+1),n.stop(e+1)}_playNightCricketOrFrog(e=!1){if(!this.ctx||!this.ambGain)return;let t=this.ctx.currentTime;if(e&&Math.random()<.38){let e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type=`sawtooth`,e.frequency.setValueAtTime(140+Math.random()*40,t),e.frequency.exponentialRampToValueAtTime(88,t+.22);let r=this.ctx.createBiquadFilter();r.type=`lowpass`,r.frequency.value=420,n.gain.setValueAtTime(.001,t),n.gain.linearRampToValueAtTime(.036,t+.04),n.gain.exponentialRampToValueAtTime(5e-4,t+.25),e.connect(r),r.connect(n),n.connect(this.ambGain),e.start(t),e.stop(t+.28);return}let n=4200+Math.random()*650;for(let e=0;e<3;e++){let r=t+e*.11,i=this.ctx.createOscillator(),a=this.ctx.createGain();i.type=`sine`,i.frequency.setValueAtTime(n,r),a.gain.setValueAtTime(1e-4,r),a.gain.linearRampToValueAtTime(.025,r+.015),a.gain.exponentialRampToValueAtTime(1e-4,r+.075),i.connect(a),a.connect(this.ambGain),i.start(r),i.stop(r+.085)}}_playDistantDinoCall(e=!1){if(!this.ctx||!this.ambGain)return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),r=this.ctx.createBiquadFilter(),i=this.ctx.createGain(),a=e?95+Math.random()*85:130+Math.random()*140;n.type=Math.random()<.5?`sawtooth`:`triangle`,n.frequency.setValueAtTime(a,t),n.frequency.linearRampToValueAtTime(a*1.18,t+.35),n.frequency.exponentialRampToValueAtTime(a*.62,t+1.35),r.type=`lowpass`,r.frequency.value=460,i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(.042,t+.22),i.gain.exponentialRampToValueAtTime(1e-4,t+1.45),n.connect(r),r.connect(i),i.connect(this.ambGain),n.start(t),n.stop(t+1.5)}playFootstep(e=1,t=`grass`,n=!1,r=1){if(!this.ctx||!this.sfxGain)return;let i=typeof t==`boolean`?t?`water`:`grass`:t,a=this.ctx.currentTime,o=Math.min(.38,(.055+e*.072)*(n?1.35:.9))*Math.max(.15,r),s=Math.max(30,116/Math.max(.35,e)**.72),c=this.ctx.createOscillator(),l=this.ctx.createGain();c.type=i===`water`||i===`rock`?`triangle`:`sine`;let u=i===`rock`?s*1.55:i===`mud`?s*.82:i===`water`?s*1.75:s;if(c.frequency.setValueAtTime(u,a),c.frequency.exponentialRampToValueAtTime(Math.max(22,u*.34),a+.13),l.gain.setValueAtTime(o,a),l.gain.exponentialRampToValueAtTime(.001,a+.14),c.connect(l),l.connect(this.sfxGain),c.start(a),c.stop(a+.15),this.noiseBuf){let e=this.ctx.createBufferSource();e.buffer=this.noiseBuf;let t=this.ctx.createBiquadFilter(),n=this.ctx.createGain(),r=.09;i===`water`?(t.type=`bandpass`,t.frequency.setValueAtTime(1400,a),t.frequency.exponentialRampToValueAtTime(520,a+.18),t.Q.value=1,r=.19,n.gain.setValueAtTime(o*.95,a)):i===`mud`?(t.type=`bandpass`,t.frequency.setValueAtTime(520,a),t.frequency.exponentialRampToValueAtTime(210,a+.14),t.Q.value=3.2,r=.15,n.gain.setValueAtTime(o*.85,a)):i===`sand`?(t.type=`highpass`,t.frequency.value=1900,r=.11,n.gain.setValueAtTime(o*.55,a)):i===`rock`?(t.type=`bandpass`,t.frequency.value=2400,t.Q.value=2.5,r=.055,n.gain.setValueAtTime(o*.72,a)):(t.type=`bandpass`,t.frequency.value=1250,t.Q.value=1.2,r=.085,n.gain.setValueAtTime(o*.42,a)),n.gain.exponentialRampToValueAtTime(.001,a+r),e.connect(t),t.connect(n),n.connect(this.sfxGain),e.start(a,Math.random()*1.2,r+.02)}}playCall(e,t,n=1,r=!1,i=0){if(!this.ctx||!this.sfxGain)return;let a=Math.max(.05,1-i),o=this.ctx.currentTime,s=t.diet===`carnivore`,c=Math.max(.3,t.adultWeightKg/1200)**-.22/Math.max(.35,n)**.55,l=r?.86:1,u=(s?175:250)*c*l,d=.65;e===`BROADCAST`?d=r?1.25:.95:e===`FRIENDLY`?(u*=1.35,d=.42):e===`THREATEN`?(u*=.82,d=.82):e===`HELP`&&(u*=1.65,d=.55);let f=this.ctx.createOscillator(),p=this.ctx.createOscillator(),m=this.ctx.createBiquadFilter(),h=this.ctx.createGain();f.type=s?`sawtooth`:`triangle`,p.type=r?`sawtooth`:`sine`,f.frequency.setValueAtTime(u*.9,o),f.frequency.linearRampToValueAtTime(u*(e===`HELP`?1.35:1.12),o+d*.25),f.frequency.exponentialRampToValueAtTime(Math.max(28,u*.58),o+d),p.frequency.setValueAtTime(u*.5,o),p.frequency.exponentialRampToValueAtTime(Math.max(24,u*.32),o+d),m.type=`lowpass`,m.frequency.setValueAtTime(Math.min(2600,u*(r?5.2:4)),o),m.frequency.exponentialRampToValueAtTime(Math.max(140,u*1.4),o+d);let g=(r?.32:.22)*a;h.gain.setValueAtTime(.001,o),h.gain.linearRampToValueAtTime(g,o+.08),h.gain.exponentialRampToValueAtTime(.001,o+d),f.connect(m),p.connect(m),m.connect(h),h.connect(this.sfxGain),f.start(o),p.start(o),f.stop(o+d+.04),p.stop(o+d+.04)}playAttack(e=!1){if(!this.ctx||!this.sfxGain)return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),r=this.ctx.createGain();n.type=`sawtooth`,n.frequency.setValueAtTime(e?120:190,t),n.frequency.exponentialRampToValueAtTime(e?32:55,t+.2),r.gain.setValueAtTime(e?.32:.22,t),r.gain.exponentialRampToValueAtTime(.001,t+.22),n.connect(r),r.connect(this.sfxGain),n.start(t),n.stop(t+.23)}playEatOrDrink(e=!1){if(!this.ctx||!this.sfxGain)return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),r=this.ctx.createGain();n.type=e?`sine`:`triangle`,n.frequency.setValueAtTime(e?520:180,t),n.frequency.exponentialRampToValueAtTime(e?280:95,t+.14),r.gain.setValueAtTime(.14,t),r.gain.exponentialRampToValueAtTime(.001,t+.15),n.connect(r),r.connect(this.sfxGain),n.start(t),n.stop(t+.16)}playScentPulse(){if(!this.ctx||!this.sfxGain)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type=`sine`,t.frequency.setValueAtTime(320,e),t.frequency.exponentialRampToValueAtTime(640,e+.32),n.gain.setValueAtTime(.14,e),n.gain.exponentialRampToValueAtTime(.001,e+.36),t.connect(n),n.connect(this.sfxGain),t.start(e),t.stop(e+.38)}playThunder(){if(!this.ctx||!this.ambGain)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type=`sawtooth`,t.frequency.setValueAtTime(66,e),t.frequency.exponentialRampToValueAtTime(22,e+1.8),n.gain.setValueAtTime(.24,e),n.gain.exponentialRampToValueAtTime(.001,e+1.9),t.connect(n),n.connect(this.ambGain),t.start(e),t.stop(e+1.95)}},a4={survival:{label:`Survival`,color:`#4ade80`},offense:{label:`Offense`,color:`#f87171`},mobility:{label:`Mobility`,color:`#38bdf8`},senses:{label:`Senses`,color:`#c084fc`},social:{label:`Social`,color:`#fbbf24`},apex:{label:`Apex`,color:`#f0abfc`}},o4=[``,`I`,`II`,`III`,`IV`,`V`];function s4(e){return o4[e]||String(e)}var c4=e=>Math.round(e*100)+`%`,l4=e=>Math.round(e*10)/10+`s`,u4=new Set([`carnotaurus`,`pachycephalosaurus`,`stegosaurus`,`ankylosaurus`,`triceratops`,`argentinosaurus`,`dreadnoughtus`]),d4=new Set([`utahraptor`,`dilophosaurus`,`allosaurus`,`tyrannosaurus`,`spinosaurus`,`quetzalcoatlus`]),f4=new Set([`utahraptor`,`dilophosaurus`,`carnotaurus`,`allosaurus`,`tyrannosaurus`,`spinosaurus`,`quetzalcoatlus`]),p4=new Set([...f4,`titanoboa`]),m4=[{id:`iron_lungs`,name:`Iron Lungs`,icon:`🫁`,category:`survival`,maxStacks:3,base:.3,describe:e=>`Stay underwater `+c4(e)+` longer; swimming stamina efficiency +`+c4(e*1.2)+`.`},{id:`efficient_digestion`,name:`Efficient Digestion`,icon:`🍃`,category:`survival`,maxStacks:4,base:.15,describe:e=>`Hunger and thirst drain `+c4(e)+` slower.`},{id:`cold_blooded`,name:`Cold Blooded Reserve`,icon:`🩸`,category:`survival`,maxStacks:3,base:.45,describe:e=>`Resting while hungry (but not starving) heals `+c4(e)+` faster.`},{id:`hematophage`,name:`Hematophage`,icon:`🍖`,category:`survival`,maxStacks:3,base:.05,carnivoreOnly:!0,describe:e=>`Eating fresh meat restores `+c4(e)+` of max health per bite.`},{id:`gut_flora`,name:`Gut Flora`,icon:`🦠`,category:`survival`,maxStacks:3,base:.4,describe:(e,t)=>t>=3?`Immune to sickness from rotten carcasses and toxic plants (100% resistance).`:`Sickness from rotten carcasses and toxic plants is `+c4(e)+` weaker and shorter.`},{id:`thick_hide`,name:`Thick Hide`,icon:`🛡️`,category:`survival`,maxStacks:3,base:.08,describe:e=>`Take `+c4(e)+` less damage; bleeding fades `+c4(Math.min(.6,e*2.2))+` faster.`},{id:`featherweight`,name:`Featherweight Bones`,icon:`🪶`,category:`mobility`,maxStacks:3,base:.06,describe:e=>`Move `+c4(e)+` faster, but take `+c4(e*3)+` more fall damage.`},{id:`enlarged_thighs`,name:`Enlarged Thighs`,icon:`🦵`,category:`mobility`,maxStacks:3,base:.18,describe:e=>`Sprinting drains stamina `+c4(e)+` slower; +`+c4(e*.7)+` speed for `+l4(2.5+e*4)+` after a charge.`},{id:`sure_footed`,name:`Sure Footed`,icon:`🐾`,category:`mobility`,maxStacks:3,base:.45,describe:(e,t)=>t>=3?`No slowdown in mud, shallow water or on slopes (100% of the penalty removed).`:`Removes `+c4(e)+` of the slowdown from mud, shallow water and slopes.`},{id:`webbed_feet`,name:`Webbed Feet`,icon:`🌊`,category:`mobility`,maxStacks:3,base:.14,describe:e=>`Swim and wade `+c4(e)+` faster.`},{id:`serrated_teeth`,name:`Serrated Teeth`,icon:`🦷`,category:`offense`,maxStacks:3,base:.3,gate:`teeth`,describe:e=>`Your bites cause `+c4(e)+` stronger bleeding.`},{id:`hypertrophic_jaw`,name:`Hypertrophic Jaw`,icon:`🐊`,category:`offense`,maxStacks:3,base:.15,gate:`jaw`,describe:e=>`Bites deal `+c4(e)+` more damage, but jaw recovery takes `+c4(e*.6)+` longer.`},{id:`bone_breaker`,name:`Bone Breaker`,icon:`🦴`,category:`offense`,maxStacks:3,base:.22,gate:`blunt`,describe:e=>`Tail, horn and headbutt attacks cripple the target, slowing it by `+c4(e)+` for `+l4(4+e*6)+`.`},{id:`adrenal_surge`,name:`Adrenal Surge`,icon:`⚡`,category:`offense`,maxStacks:3,base:.18,describe:e=>`Below 30% health: +`+c4(e)+` speed and +`+c4(e*.9)+` damage for `+l4(5+e*10)+`, once per fight (`+Math.round(50-e*45)+`s cooldown).`},{id:`venom_glands`,name:`Venom Glands`,icon:`☠️`,category:`offense`,maxStacks:3,base:.06,gate:`venom`,describe:e=>`Bites poison the target for `+c4(e)+` of your bite damage per second over 6s. Dilophosaurus: +50%.`},{id:`keen_nose`,name:`Keen Nose`,icon:`👃`,category:`senses`,maxStacks:3,base:.4,describe:e=>`Smell carcasses, blood and threats from `+c4(e)+` farther; scent wisps reach further.`},{id:`night_eyes`,name:`Night Eyes`,icon:`🌙`,category:`senses`,maxStacks:3,base:.35,describe:e=>`Night vision is `+c4(e)+` brighter, with thinner night fog.`},{id:`silent_stalker`,name:`Silent Stalker`,icon:`🤫`,category:`senses`,maxStacks:3,base:.3,describe:e=>`Footsteps are `+c4(e)+` quieter; predators notice you `+c4(e*.8)+` later.`},{id:`alpha_bellow`,name:`Alpha Bellow`,icon:`📣`,category:`social`,maxStacks:3,base:.12,describe:e=>`Your calls rally nearby herd members: +`+c4(e)+` speed and courage for `+l4(8+e*20)+`.`},{id:`social_bonding`,name:`Social Bonding`,icon:`💞`,category:`social`,maxStacks:3,base:.2,describe:e=>`Standing rises `+c4(e)+` faster; nearby herd members heal `+Math.round(e*3*10)/10+`% of max health per second.`},{id:`titan_hide`,name:`Titan Hide`,icon:`🗿`,category:`apex`,apex:!0,maxStacks:2,base:.12,visual:{tint:`#8d8f86`,emissive:`#6b7280`,label:`Stone-grey plated hide`},describe:e=>`Take `+c4(e)+` less damage and bleed `+c4(Math.min(.7,e*2))+` less. Stone-grey plated hide.`},{id:`primal_roar`,name:`Primal Roar`,icon:`🦖`,category:`apex`,apex:!0,maxStacks:2,base:.35,visual:{tint:`#b91c1c`,emissive:`#7f1d1d`,label:`Crimson war markings`},describe:e=>`Calls frighten smaller dinosaurs within `+Math.round(45*(1+e))+`m into fleeing. Crimson war markings.`},{id:`primordial_vigor`,name:`Primordial Vigor`,icon:`💚`,category:`apex`,apex:!0,maxStacks:2,base:.15,visual:{tint:`#15803d`,emissive:`#14532d`,label:`Emerald life glow`},describe:e=>`+`+c4(e)+` max health and slow regeneration even while moving. Emerald life glow.`},{id:`apex_fury`,name:`Apex Fury`,icon:`🔥`,category:`apex`,apex:!0,maxStacks:2,base:.14,visual:{tint:`#ea580c`,emissive:`#9a3412`,label:`Molten amber sheen`},describe:e=>`All attacks deal `+c4(e)+` more damage. Molten amber sheen.`}],h4=Object.fromEntries(m4.map(e=>[e.id,e])),g4=.62;function _4(e,t){let n=h4[e];if(!n||t<=0)return 0;let r=Math.min(t,n.maxStacks),i=0,a=n.base;for(let e=0;e<r;e++)i+=a,a*=g4;return i}function v4(e,t){let n=h4[e];return n?n.describe(_4(e,t),t):``}function y4(e,t){if(!e||!t)return!1;let n=t.diet===`carnivore`;if(e.carnivoreOnly&&!n)return!1;switch(e.gate){case`teeth`:return f4.has(t.id);case`jaw`:return d4.has(t.id);case`blunt`:return u4.has(t.id);case`venom`:return p4.has(t.id);default:return!0}}function b4(e,t,n){let r=function(e,t){let n=[];for(let t of k)t.id!==`hatchling`&&e>=t.minGrowth&&n.push({id:t.id,label:t.label,apex:t.id===`ancient`});let r=k.find(e=>e.id===`ancient`);if(e>=r.minGrowth){let a=i(r.minGrowth,t),o=i(e,t),s=Math.floor((o-a+1e-6)/.5);for(let e=1;e<=s;e++)n.push({id:`ancient+`+e,label:`Ancient +`+(e*.5).toFixed(1)+`x`,apex:!0})}return n}(t,n),a=[],o=e.picksPerStage||1;for(let t of r){let n=e.granted.includes(t.id),r=n?o:0;n||e.granted.push(t.id);for(let n=r+1;n<=3;n++){let r={...t,number:n};e.pending.push(r),a.push(r)}}if(o<3&&e.granted.length){let t=new Map(r.map((e,t)=>[e.id,t]));e.pending.sort((e,n)=>{let r=t.has(e.id)?t.get(e.id):1/0,i=t.has(n.id)?t.get(n.id):1/0;return r===i?(e.number||1)-(n.number||1):r<i?-1:1})}return e.picksPerStage=3,a}function x4(e,t){return e>=k.find(e=>e.id===`ancient`).minGrowth||!!t?.apex}function S4(e){return Object.entries(e||{}).filter(([e,t])=>h4[e]&&t>0).map(([e,t])=>({id:e,name:h4[e].name,icon:h4[e].icon,stacks:t,apex:!!h4[e].apex}))}var C4=[`clear`,`clear`,`overcast`,`rain`,`storm`],w4=class{constructor(e,t,n={}){this.canvas=e,this.saveState=t,this.cb=n,this.audio=new i4,this.audio.applyVolumes(t.options),this.renderer=new sy({canvas:e,antialias:!0,powerPreference:`high-performance`}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=2,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.16,this.scene=new va,this.preset=p[t.options.renderDistance||`high`]||p.high,this.graphicsPreset=m[t.options.graphicsQuality||`high`]||m.high,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.graphicsPreset.pixelRatioCap)),this.camera=new Tm(56,16/9,.25,this.preset.far),this.world=function(e,t){let n=new J;e.add(n);let r=new rp(d,d,160,160);r.rotateX(-Math.PI/2);let i=r.attributes.position;for(let e=0;e<i.count;e++){let t=i.getX(e),n=i.getZ(e);i.setY(e,w2(t,n))}r.computeVertexNormals();let a=r.attributes.normal,o=new Float32Array(i.count*3),s=new Y,c=new Y(`#6b5a42`),l=new Y(`#4a3f2f`),u=new Y(`#d4c08e`),f=new Y(`#6e695f`),p=new Y(`#575b49`);for(let e=0;e<i.count;e++){let t=i.getX(e),n=i.getY(e),r=i.getZ(e),d=a.getY(e),m=Math.max(0,Math.min(1,(1-d)*3.8)),h=E2(t,r),g=v2(t*.032,r*.032),_=v2(t*.095+31.4,r*.095-19.2);if(n<-.5)s.set(`#2c4d49`).lerp(l,.35);else if(h===`beach`||n<1.35){let e=Math.max(0,1-Math.max(0,n)/1.35);s.copy(u).lerp(l,e*.55+_*.15)}else h===`river`||h===`lake`?s.copy(u).lerp(l,.42+g*.25):h===`swamp`?s.set(`#384a2d`).lerp(l,.32+g*.35):h===`mountains`||n>28?s.copy(f).lerp(p,g*.55):h===`jungle`?(s.set(`#2d5928`).lerp(new Y(`#426b2d`),g*.65),s.lerp(c,Math.max(0,_-.52)*.85)):(s.set(`#698739`).lerp(new Y(`#919c45`),g*.7),s.lerp(new Y(`#a38c4f`),Math.max(0,_-.55)*.75));if(m>.16&&n>1.2){let e=Math.min(.88,(m-.16)*1.4);s.lerp(n>16?f:c,e)}o[e*3]=s.r,o[e*3+1]=s.g,o[e*3+2]=s.b}r.setAttribute(`color`,new To(o,3));let m=new gp({vertexColors:!0,map:function(){if(hy)return hy;let e=document.createElement(`canvas`);e.width=256,e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#d9d9d9`,t.fillRect(0,0,256,256);let n=4219,r=()=>(n=n*1664525+0x3c6ef35f>>>0)/4294967296;for(let e=0;e<60;e++){let e=r()*256,n=r()*256,i=14+r()*28,a=r()>.5,o=t.createRadialGradient(e,n,0,e,n,i);o.addColorStop(0,a?`rgba(255,255,255,0.12)`:`rgba(60,55,40,0.14)`),o.addColorStop(1,`rgba(0,0,0,0)`),t.fillStyle=o,t.fillRect(e-i,n-i,i*2,i*2)}for(let e=0;e<1800;e++){let e=r()*256,n=r()*256,i=1+r()*2.5,a=1+r()*3.5;t.fillStyle=r()>.48?`rgba(255,255,255,0.11)`:`rgba(35,30,20,0.14)`,t.fillRect(e,n,i,a)}let i=new hu(e);return i.wrapS=ne,i.wrapT=ne,i.repeat.set(34,34),i.colorSpace=hn,i.needsUpdate=!0,hy=i,i}(),roughness:.9,metalness:.02}),h=new rl(r,m);h.receiveShadow=!0,n.add(h);let g=function(){if(my)return my;let e=document.createElement(`canvas`);e.width=256,e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#1d6978`,t.fillRect(0,0,256,256);for(let e=0;e<42;e++){let n=e*53%256,r=e*97%256,i=t.createRadialGradient(n,r,2,n,r,28);i.addColorStop(0,`rgba(138, 224, 235, 0.28)`),i.addColorStop(.6,`rgba(56, 152, 168, 0.10)`),i.addColorStop(1,`rgba(29, 105, 120, 0)`),t.fillStyle=i,t.fillRect(n-28,r-28,56,56)}let n=new hu(e);return n.wrapS=ne,n.wrapT=ne,n.repeat.set(22,22),n.colorSpace=hn,n.needsUpdate=!0,my=n,n}(),_=new rp(d*1.45,d*1.45,1,1);_.rotateX(-Math.PI/2);let v=new rl(_,new gp({color:`#25828c`,map:g,roughness:.16,metalness:.28,transparent:!0,opacity:.82}));v.position.y=0,v.receiveShadow=!0,n.add(v);let y=t?.vegRatio??1,b=new la,x=function(){if(_y)return _y;let e=document.createElement(`canvas`);e.width=256,e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#808080`,t.fillRect(0,0,256,256);let n=3191,r=()=>(n=n*1664525+0x3c6ef35f>>>0)/4294967296;for(let e=0;e<110;e++){let e=r()*256,n=2+r()*5;t.fillStyle=r()>.5?`rgba(235,235,235,0.45)`:`rgba(20,20,20,0.55)`,t.fillRect(e,0,n,256)}for(let e=0;e<256;e+=14)t.fillStyle=`rgba(18,18,18,0.45)`,t.fillRect(0,e,256,2.5);let i=new hu(e);return i.wrapS=ne,i.wrapT=ne,i.repeat.set(1,3),i.needsUpdate=!0,_y=i,i}(),S=function(){if(vy)return vy;let e=document.createElement(`canvas`);e.width=256,e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#7e7e7e`,t.fillRect(0,0,256,256);let n=8821,r=()=>(n=n*1664525+0x3c6ef35f>>>0)/4294967296;for(let e=0;e<140;e++){let e=r()*256,n=r()*256,i=6+r()*20,a=4+r()*14;t.fillStyle=r()>.45?`rgba(220,220,220,0.22)`:`rgba(28,28,28,0.28)`,t.beginPath(),t.ellipse(e,n,i,a,r()*Math.PI,0,Math.PI*2),t.fill()}for(let e=0;e<22;e++){let e=r()*256,n=r()*256;t.strokeStyle=`rgba(18,18,18,0.55)`,t.lineWidth=1.5,t.beginPath(),t.moveTo(e,n),t.lineTo(e+(r()-.5)*70,n+(r()-.5)*45),t.stroke()}let i=new hu(e);return i.wrapS=ne,i.wrapT=ne,i.needsUpdate=!0,vy=i,i}(),C={uWindTime:{value:0},uWindStrength:{value:.16}},w=new gp({map:function(){if(gy)return gy;let e=document.createElement(`canvas`);e.width=256,e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#5c4632`,t.fillRect(0,0,256,256);let n=7331,r=()=>(n=n*1664525+0x3c6ef35f>>>0)/4294967296;for(let e=0;e<95;e++){let e=r()*256,n=2+r()*5;t.fillStyle=r()>.45?`rgba(34,22,14,0.44)`:`rgba(130,104,76,0.28)`,t.fillRect(e,0,n,256)}for(let e=0;e<256;e+=14)t.fillStyle=`rgba(28,18,12,0.22)`,t.fillRect(0,e,256,2.5);for(let e=0;e<42;e++){let e=r()*256,n=r()*256;t.fillStyle=`rgba(78,118,52,0.34)`,t.beginPath(),t.ellipse(e,n,4+r()*9,3+r()*6,r()*Math.PI,0,Math.PI*2),t.fill()}let i=new hu(e);return i.wrapS=ne,i.wrapT=ne,i.repeat.set(1,3),i.colorSpace=hn,i.needsUpdate=!0,gy=i,i}(),bumpMap:x,bumpScale:.09,roughness:.92,metalness:.02}),T=new gp({vertexColors:!0,roughness:.7,metalness:.03,side:2});T.onBeforeCompile=e=>{e.uniforms.uWindTime=C.uWindTime,e.uniforms.uWindStrength=C.uWindStrength,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        uniform float uWindTime;
        uniform float uWindStrength;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec3 instW = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
        #else
          vec3 instW = vec3(0.0);
        #endif
        float swayMask = clamp(position.y * 0.42, 0.0, 1.8);
        float wPhase = uWindTime * 2.1 + instW.x * 0.17 + instW.z * 0.13 + position.x * 0.4;
        transformed.x += sin(wPhase) * swayMask * uWindStrength;
        transformed.z += cos(wPhase * 0.85) * swayMask * uWindStrength * 0.65;`)};let E=new gp({vertexColors:!0,bumpMap:S,bumpScale:.11,roughness:.88,metalness:.04}),D=[];function O(e,t,r,i,a,o,s,c,l=!0){let u=Math.max(8,Math.round(a*y)),d=new ml(e,t,u),f=r?new ml(r,i,u):null;d.castShadow=l,d.receiveShadow=!0,f&&(f.castShadow=l,f.receiveShadow=!0);let p=0,m=o;for(let e=0;e<u*9&&p<u;e++){m=m*1664525+0x3c6ef35f>>>0;let e=(m%1e4/1e4-.5)*1300;m=m*1664525+0x3c6ef35f>>>0;let t=(m%1e4/1e4-.5)*1300,n=w2(e,t),r=E2(e,t),i=m%1e3/1e3;if(!s(e,t,n,r,i))continue;let a=c(r,i);b.position.set(e,n-.25,t),b.rotation.set(0,m%628/100,0),b.scale.set(a[0],a[1],a[2]),b.updateMatrix(),d.setMatrixAt(p,b.matrix),f&&f.setMatrixAt(p,b.matrix),p++}return d.count=p,d.instanceMatrix.needsUpdate=!0,n.add(d),f&&(f.count=p,f.instanceMatrix.needsUpdate=!0,n.add(f)),{meshA:d,meshB:f,fullCount:p}}let k=function(){let e=new Su(.3,.78,15,7);e.translate(0,7.5,0);let t=[],n=new Y(`#183d20`),r=new Y(`#275c2c`),i=new Y(`#4a8538`),a=new Y,o=[{y:5.5,r:4.9,h:3.5,lobes:5},{y:8.2,r:4.2,h:3.2,lobes:5},{y:10.8,r:3.4,h:2.8,lobes:4},{y:13.1,r:2.4,h:2.5,lobes:4},{y:15,r:1.4,h:2,lobes:3}];for(let e=0;e<o.length;e++){let s=o[e];for(let o=0;o<s.lobes;o++){let c=o/s.lobes*Math.PI*2+e*.47,l=s.r*(.86+(o+e)%3*.11),u=new Cu(l*.48,l*1.08,4);u.scale(1,1,.52),u.rotateX(Math.PI*.58),u.translate(0,0,l*.44),u.rotateY(c),u.translate(0,s.y,0);let d=u.attributes.position,f=new Float32Array(d.count*3);for(let e=0;e<d.count;e++){let t=d.getX(e),o=d.getY(e),c=d.getZ(e),l=Math.hypot(t,c)/Math.max(1,s.r),u=Math.max(0,Math.min(1,(o-4.5)/12));a.copy(n).lerp(r,Math.min(1,l*.8+u*.35)).lerp(i,Math.max(0,l-.55)*.8+u*.25),f[e*3]=a.r,f[e*3+1]=a.g,f[e*3+2]=a.b}u.setAttribute(`color`,new To(f,3)),t.push(u)}}return{trunkGeo:e,crownGeo:b2(t)}}();O(k.trunkGeo,w,k.crownGeo,T,420,4099,(e,t,n,r,i)=>n>2.2&&n<36&&(r===`jungle`||r===`swamp`||r===`mountains`||r===`plains`&&i<.12),(e,t)=>{let n=.72+t*.92;return[n,n*(.9+t*.25),n]},!0);let A=function(){let e=[],t=0,n=0;for(let r=0;r<4;r++){let i=.56-r*.08,a=new Su(.48-r*.07,i,2.75,7);a.translate(0,1.3,0),a.rotateZ(-.07-r*.04),a.translate(t,n,0),e.push(a),t+=Math.sin(.07+r*.04)*2.6,n+=Math.cos(.07+r*.04)*2.6}let r=b2(e),i=[];for(let e=0;e<9;e++){let r=e/9*Math.PI*2+e%2*.18,a=e%2==0,o=x2(a?5.6:6.4,a?1.15:1.32,a?1.7:.9,a?1.6:2.3,5,`#1e5424`,`#619c39`);o.rotateX(a?-.22:.08),o.rotateY(r),o.translate(t,n-.15,0),i.push(o)}return{trunkGeo:r,crownGeo:b2(i)}}();O(A.trunkGeo,w,A.crownGeo,T,380,7321,(e,t,n,r,i)=>n>1.3&&n<24&&(r===`jungle`||r===`river`||r===`lake`||r===`beach`||r===`plains`&&i<.1),(e,t)=>{let n=.75+t*.85;return[n,n,n]},!0);let j=new Su(.24,.36,3.2,6);j.translate(0,1.6,0),O(j,w,S2(8,3.3,.85,3),T,340,5519,(e,t,n,r)=>n>1.2&&n<25&&(r===`jungle`||r===`swamp`||r===`river`),(e,t)=>{let n=.75+t*.75;return[n,n,n]},!1);let M=O(S2(7,2.6,.68,.18),T,null,null,1100,9913,(e,t,n,r,i)=>n>.9&&n<27&&(r===`jungle`||r===`swamp`||r===`river`||r===`lake`||r===`plains`&&i<.14),(e,t)=>[.65+t*.95,.65+t*.75,.65+t*.95],!1);D.push({mesh:M.meshA,fullCount:M.fullCount});let N=O(function(){let e=[];for(let t=0;t<5;t++){let n=t/5*Math.PI*2+t%3*.22,r=1.45+t%3*.4,i=x2(r,.24,r*.72,r*.28,2,`#4c6e29`,`#a6ad45`);i.rotateX(-.55-t%2*.18),i.rotateY(n),e.push(i)}return b2(e)}(),T,null,null,1400,2741,(e,t,n,r,i)=>n>1.2&&n<24&&(r===`plains`||r===`river`||r===`jungle`&&i<.25),(e,t)=>[.8+t*1.15,.7+t*.9,.8+t*1.15],!1);D.push({mesh:N.meshA,fullCount:N.fullCount}),O(function(){let e=new np(2.1,1),t=e.attributes.position,n=new Float32Array(t.count*3),r=new Y(`#666258`),i=new Y(`#47453f`),a=new Y(`#466335`),o=new Y;for(let e=0;e<t.count;e++){let s=t.getX(e),c=t.getY(e),l=t.getZ(e),u=.8+.34*Math.sin(s*1.7+l*1.3)*Math.cos(c*1.9),d=c<0?c*.55:c*.82;t.setXYZ(e,s*u,d*u,l*u),c>.75?o.copy(r).lerp(a,.58):c<-.3?o.copy(i):o.copy(r),n[e*3]=o.r,n[e*3+1]=o.g,n[e*3+2]=o.b}return e.setAttribute(`color`,new To(n,3)),e.computeVertexNormals(),e}(),E,null,null,290,6101,(e,t,n,r,i)=>n>.8&&(r===`mountains`||r===`river`||r===`lake`||r===`beach`||i<.35),(e,t)=>[.6+t*1.65,.45+t*1.05,.6+t*1.55],!0),O(function(){let e=new Tu(1.9,1),t=e.attributes.position,n=new Float32Array(t.count*3),r=new Y(`#575854`),i=new Y(`#3b3d3a`),a=new Y(`#446632`),o=new Y;for(let e=0;e<t.count;e++){let s=t.getX(e),c=t.getY(e),l=t.getZ(e),u=.84+.28*Math.cos(s*2.2-l*1.6)+.14*Math.sin(c*3.1),d=c<0?c*.45:c*1.15;t.setXYZ(e,s*u*.85,d*u,l*u*1.05),c>.65?o.copy(r).lerp(a,.68):c<-.25?o.copy(i):o.copy(r),n[e*3]=o.r,n[e*3+1]=o.g,n[e*3+2]=o.b}return e.setAttribute(`color`,new To(n,3)),e.computeVertexNormals(),e}(),E,null,null,180,6823,(e,t,n,r,i)=>n>1.2&&(r===`mountains`||r===`jungle`||r===`river`||i<.25),(e,t)=>[.55+t*1.45,.65+t*1.35,.55+t*1.35],!0);let P=O(function(){let e=[];for(let[t,n,r,i,a,o]of[[0,.08,0,.26,.13,.22],[.34,.06,.22,.19,.1,.17],[-.28,.05,.18,.16,.09,.19]]){let s=new np(1,0);s.scale(i,a,o),s.translate(t,n,r);let c=new Y(`#6f6b60`).offsetHSL(0,0,t*.15),l=new Float32Array(s.attributes.position.count*3);for(let e=0;e<s.attributes.position.count;e++)l[e*3]=c.r,l[e*3+1]=c.g,l[e*3+2]=c.b;s.setAttribute(`color`,new To(l,3)),e.push(s)}return b2(e)}(),E,null,null,780,3317,(e,t,n,r,i)=>n>.3&&n<32&&(r===`river`||r===`beach`||r===`lake`||r===`mountains`||i<.5),(e,t)=>[.6+t*1.3,.6+t*1.1,.6+t*1.3],!1);D.push({mesh:P.meshA,fullCount:P.fullCount});let F=O(function(){let e=new Su(.035,.055,1.35,5);e.rotateZ(Math.PI/2),e.translate(0,.04,0);let t=new Su(.02,.035,.52,4);t.rotateZ(Math.PI/2-.52),t.rotateY(.42),t.translate(.28,.08,.12);let n=b2([e,t]),r=new Y(`#5a4531`),i=new Float32Array(n.attributes.position.count*3);for(let e=0;e<n.attributes.position.count;e++)i[e*3]=r.r,i[e*3+1]=r.g,i[e*3+2]=r.b;return n.setAttribute(`color`,new To(i,3)),n}(),E,null,null,620,4793,(e,t,n,r)=>n>1.2&&n<26&&(r===`jungle`||r===`swamp`||r===`plains`||r===`river`),(e,t)=>[.7+t*1.1,.7+t*.9,.7+t*1.1],!1);D.push({mesh:F.meshA,fullCount:F.fullCount});let ee=new vc({map:function(){if(by)return by;let e=document.createElement(`canvas`);e.width=256,e.height=64;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,0,64);n.addColorStop(0,`rgba(235, 252, 255, 0.0)`),n.addColorStop(.38,`rgba(240, 253, 255, 0.65)`),n.addColorStop(.58,`rgba(225, 248, 252, 0.45)`),n.addColorStop(1,`rgba(215, 242, 248, 0.0)`),t.fillStyle=n,t.fillRect(0,0,256,64);for(let e=0;e<60;e++){let n=e/60*256+Math.sin(e*3.7)*5,r=28.8+Math.cos(e*2.3)*10,i=3+e%5*2.2;t.fillStyle=`rgba(255, 255, 255, 0.42)`,t.beginPath(),t.arc(n,r,i,0,Math.PI*2),t.fill()}let r=new hu(e);return r.wrapS=ne,r.wrapT=I,r.needsUpdate=!0,by=r,r}(),transparent:!0,opacity:.42,depthWrite:!1}),te=new rp(7.5,2.8);te.rotateX(-Math.PI/2);let re=new ml(te,ee,220),ie=0,L=5153;for(let e=0;e<5e3&&ie<220;e++){L=L*1664525+0x3c6ef35f>>>0;let e=(L%1e4/1e4-.5)*1240;L=L*1664525+0x3c6ef35f>>>0;let t=(L%1e4/1e4-.5)*1240,n=w2(e,t);if(Math.abs(+n)<.48){b.position.set(e,.06,t),b.rotation.set(0,L%628/100,0);let n=.75+L%100/100*1.15;b.scale.set(n,1,n),b.updateMatrix(),re.setMatrixAt(ie++,b.matrix)}}re.count=ie,re.instanceMatrix.needsUpdate=!0,n.add(re);let R=new gp({color:`#3c6b78`,roughness:.06,metalness:.38,transparent:!0,opacity:0,depthWrite:!1}),z=new xu(2.8,14);z.rotateX(-Math.PI/2);let B=new ml(z,R,70),ae=0,oe=9941;for(let e=0;e<900&&ae<70;e++){oe=oe*1664525+0x3c6ef35f>>>0;let e=(oe%1e4/1e4-.5)*860;oe=oe*1664525+0x3c6ef35f>>>0;let t=(oe%1e4/1e4-.5)*860,n=w2(e,t);if(n>1&&n<16){b.position.set(e,n+.07,t),b.rotation.set(0,oe%628/100,0);let r=.6+oe%100/100*1.1,i=.5+(oe>>4)%100/100*.9;b.scale.set(r,1,i),b.updateMatrix(),B.setMatrixAt(ae++,b.matrix)}}B.count=ae,B.instanceMatrix.needsUpdate=!0,B.visible=!1,n.add(B);let se=new Su(.45,.56,7.2,7);se.rotateZ(Math.PI/2),se.translate(0,.32,0),O(se,w,null,null,130,8417,(e,t,n,r)=>n>1.5&&n<24&&(r===`jungle`||r===`swamp`||r===`river`),(e,t)=>[.7+t*.8,.7+t*.6,.7+t*.8],!1);let ce=[{x:-135,z:-265},{x:95,z:-290},{x:-290,z:-120}],le=new gp({color:`#5c5850`,roughness:.92});for(let e of ce){let t=w2(e.x,e.z),r=new rl(new op(10,3.8,8,14,Math.PI),le);r.position.set(e.x,t-.5,e.z),r.rotation.y=.4,r.castShadow=!0,r.receiveShadow=!0,n.add(r)}let ue=[],de=S2(6,1.55,.46,.1),fe=new ap(.2,6,6),pe=new gp({color:`#d9483b`,roughness:.42}),me=new gp({color:`#a855f7`,emissive:`#3b0764`,emissiveIntensity:.45,roughness:.4}),he=9187;for(let e=0;e<65;e++){let t=0,r=0,i=-10;for(let e=0;e<20&&(he=he*1664525+0x3c6ef35f>>>0,t=(he%1e4/1e4-.5)*960,he=he*1664525+0x3c6ef35f>>>0,r=(he%1e4/1e4-.5)*960,!((i=w2(t,r))>1.8&&i<24));e++);if(i<=1.8)continue;let a=new J;a.position.set(t,i,r);let o=new rl(de,T);a.add(o);for(let t=0;t<5;t++){let n=t/5*Math.PI*2,r=new rl(fe,e%6==4?me:pe);r.position.set(Math.cos(n)*.75,.65+t%2*.22,Math.sin(n)*.75),a.add(r)}n.add(a),ue.push({id:`flora_${e}`,toxic:e%6==4,x:t,y:i,z:r,food:100,maxFood:100,mesh:a})}let ge=new ap(260,24,16),_e=ge.attributes.position,V=new Float32Array(_e.count*3);ge.setAttribute(`color`,new To(V,3));let H=new rl(ge,new vc({vertexColors:!0,side:1,depthWrite:!1,depthTest:!1,fog:!1}));H.renderOrder=-1e3,H.frustumCulled=!1,e.add(H);let U=new pm(`#e0f2ff`,`#6e7e4f`,1.15);e.add(U);let ve=new th(`#c4dff8`,.5);ve.position.set(-110,75,-95),e.add(ve);let ye=new th(`#fff0c8`,1.55);ye.position.set(120,180,90),ye.castShadow=!0,ye.shadow.mapSize.set(t?.shadowMap||1024,t?.shadowMap||1024),ye.shadow.camera.near=10,ye.shadow.camera.far=420,ye.shadow.camera.left=-95,ye.shadow.camera.right=95,ye.shadow.camera.top=95,ye.shadow.camera.bottom=-95,e.add(ye),e.add(ye.target);let be=new dc(new ws({map:wy(`#ffffff`,`#ffd06b`,128),transparent:!0,blending:2,depthWrite:!1,fog:!1}));be.scale.set(110,110,1),e.add(be);let xe=new dc(new ws({map:wy(`#f2f8ff`,`#8bc0fa`,128),transparent:!0,blending:2,depthWrite:!1,fog:!1}));xe.scale.set(66,66,1),e.add(xe);let Se=new Float32Array(840);for(let e=0;e<280;e++){let t=Math.random()*Math.PI*2,n=Math.random()*Math.PI*.42;Se[e*3]=Math.cos(t)*Math.cos(n)*460,Se[e*3+1]=Math.sin(n)*460+40,Se[e*3+2]=Math.sin(t)*Math.cos(n)*460}let Ce=new ps;Ce.setAttribute(`position`,new To(Se,3));let we=new su({map:wy(`#ffffff`,`#bcd8ff`,64),size:7.5,transparent:!0,opacity:0,blending:2,depthWrite:!1,fog:!1}),Te=new fu(Ce,we);e.add(Te);let Ee=new Float32Array(2520);for(let e=0;e<420;e++){let t=(Math.random()-.5)*90,n=Math.random()*42,r=(Math.random()-.5)*90;Ee[e*6+0]=t,Ee[e*6+1]=n,Ee[e*6+2]=r,Ee[e*6+3]=t-.25,Ee[e*6+4]=n-2.4,Ee[e*6+5]=r}let et=new ps;et.setAttribute(`position`,new To(Ee,3));let tt=new xl({color:`#b8dcf0`,transparent:!0,opacity:0,depthWrite:!1}),W=new ou(et,tt);e.add(W);let nt={godRays:!0,mist:!0,fireflies:!0,swayEnabled:!0,puddles:!0,wetSheen:!0},rt=new J,it=new vc({map:function(){if(xy)return xy;let e=document.createElement(`canvas`);e.width=128,e.height=256;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,128,0);n.addColorStop(0,`rgba(255, 238, 190, 0.0)`),n.addColorStop(.28,`rgba(255, 242, 200, 0.34)`),n.addColorStop(.5,`rgba(255, 248, 220, 0.72)`),n.addColorStop(.72,`rgba(255, 242, 200, 0.34)`),n.addColorStop(1,`rgba(255, 238, 190, 0.0)`),t.fillStyle=n,t.fillRect(0,0,128,256),t.globalCompositeOperation=`destination-in`;let r=t.createLinearGradient(0,0,0,256);r.addColorStop(0,`rgba(255,255,255,0.0)`),r.addColorStop(.18,`rgba(255,255,255,0.85)`),r.addColorStop(.65,`rgba(255,255,255,0.55)`),r.addColorStop(1,`rgba(255,255,255,0.0)`),t.fillStyle=r,t.fillRect(0,0,128,256);let i=new hu(e);return i.needsUpdate=!0,xy=i,i}(),color:`#ffe49e`,transparent:!0,opacity:.11,blending:2,side:2,depthWrite:!1}),G=new rp(14,48),at=[];for(let e=0;e<16;e++){let t=e/16*Math.PI*2,n=14+e%4*14,r=new rl(G,it),i=Math.cos(t)*n,a=Math.sin(t)*n;r.position.set(i,17,a),r.rotation.y=t+Math.PI*.35,r.rotation.z=.28,rt.add(r),at.push({mesh:r,ox:i,oz:a,phase:e*.7})}e.add(rt);let ot=new J,st=wy(`#e2f2ee`,`#a8ccc4`,128),ct=[];for(let e=0;e<28;e++){let t=new dc(new ws({map:st,transparent:!0,opacity:.22,depthWrite:!1})),n=16+e%4*7;t.scale.set(n,n*.55,1);let r=e/28*Math.PI*2,i=10+e%5*13;ot.add(t),ct.push({sprite:t,ox:Math.cos(r)*i,oz:Math.sin(r)*i,phase:e*1.1,driftSpeed:.4+e%3*.25})}e.add(ot);let lt=new J,ut=wy(`#faffb0`,`#8ce036`,64),dt=[];for(let e=0;e<42;e++){let t=new dc(new ws({map:ut,transparent:!0,opacity:0,blending:2,depthWrite:!1})),n=.55+e%3*.22;t.scale.set(n,n,1);let r=e/42*Math.PI*2,i=6+e%6*7.5;lt.add(t),dt.push({sprite:t,ox:Math.cos(r)*i,oz:Math.sin(r)*i,baseY:1+e%4*.85,phase:e*1.7})}e.add(lt);let ft=new _a(`#a6ced6`,t?.fogDensity||.0019);e.fog=ft,e.background=new Y(`#a6ced6`);let pt=new Y(`#3b7ec4`),mt=new Y(`#bfe0e0`),ht=new Y(`#3c4a75`),gt=new Y(`#e8945a`),_t=new Y(`#0c1a30`),vt=new Y(`#1d334f`),yt=new Y(`#2d3e4a`),bt=new Y(`#4d616e`),xt=new Y,St=new Y,Ct=new Y;return{worldGroup:n,terrainMesh:h,waterMesh:v,floraPatches:ue,caveLocations:ce,sunLight:ye,fog:ft,godRayGroup:rt,mistGroup:ot,fireflyGroup:lt,applyGraphicsQuality:function(e){if(!e)return;nt.godRays=!!e.godRays,nt.mist=!!e.mist,nt.fireflies=!!e.fireflies,nt.swayEnabled=!!e.swayEnabled,nt.puddles=!!e.puddles,nt.wetSheen=!!e.wetSheen,w.bumpMap=e.bumpMaps?x:null,w.needsUpdate=!0,E.bumpMap=e.bumpMaps?S:null,E.needsUpdate=!0;let t=e.clutterRatio??1;for(let e of D)e.mesh.count=Math.max(4,Math.round(e.fullCount*t)),e.mesh.instanceMatrix.needsUpdate=!0;rt.visible=nt.godRays,ot.visible=nt.mist,lt.visible=nt.fireflies,nt.puddles||(B.visible=!1),e.shadowMap&&ye.shadow.mapSize.x!==e.shadowMap&&(ye.shadow.mapSize.set(e.shadowMap,e.shadowMap),ye.shadow.map&&(ye.shadow.map.dispose(),ye.shadow.map=null))},updateAtmosphere:function(t,n,r,i,a){let o=(t-6)/24*Math.PI*2,s=Math.sin(o),c=Math.cos(o),l=Math.max(0,Math.min(1,(s+.14)/.55)),u=Math.max(0,1-Math.abs(s)/.36),d=n===`storm`?1:n===`rain`?.65:n===`overcast`?.22:0;xt.copy(_t).lerp(pt,l),xt.lerp(ht,u*.55*(1-d*.5)),xt.lerp(yt,d*.62),St.copy(vt).lerp(mt,l),St.lerp(gt,u*.68*(1-d*.55)),St.lerp(bt,d*.58),H.position.set(r.x,0,r.z);let f=ge.attributes.color;for(let e=0;e<_e.count;e++){let t=_e.getY(e)/260,n=Math.max(0,Math.min(1,Math.max(0,t)**.58));Ct.copy(St).lerp(xt,n),f.setXYZ(e,Ct.r,Ct.g,Ct.b)}f.needsUpdate=!0,e.background.copy(St),ft.color.copy(St),ft.density=(a||.0019)*(1+d*.68+(1-l)*.32);let p=s>=-.05?c*170:-c*170,h=Math.max(28,Math.abs(s)*170);ye.position.set(r.x+p,r.y+h,r.z+65),ye.target.position.set(r.x,r.y,r.z),s>=-.05?(ye.color.set(`#fff0c8`).lerp(new Y(`#ff9d5c`),u*.65),ye.intensity=(.58+l*1.3)*(1-d*.36)):(ye.color.set(`#a8cef8`),ye.intensity=.68*(1-d*.22)),U.intensity=.62+l*.62*(1-d*.18),ve.intensity=.26+l*.34*(1-d*.2),ve.position.set(r.x-p*.75,r.y+Math.max(35,h*.45),r.z-48.75),U.color.copy(St).lerp(new Y(`#ffffff`),.35),be.position.set(r.x+c*380,s*340,r.z+120),be.visible=s>-.15,be.material.opacity=Math.max(0,1-d*.85),xe.position.set(r.x-c*380,-s*340,r.z-120),xe.visible=s<.15,xe.material.opacity=Math.max(0,(1-l)*(1-d*.65)),Te.position.set(r.x,0,r.z),we.opacity=Math.max(0,(1-l)*.9*(1-d)),g.offset.x+=i*.018,g.offset.y+=i*.011,C.uWindTime.value+=i*(1+d*1.45);let _=nt.swayEnabled?.14+d*.42:0;C.uWindStrength.value+=(_-C.uWindStrength.value)*Math.min(1,i*3);let v=C.uWindTime.value;ee.opacity=.28+Math.sin(v*1.6)*.16+d*.12,re.position.y=Math.sin(v*1.2)*.03;let y=nt.puddles&&d>.25;if(B.visible=y,y){let e=Math.min(.68,(d-.2)*.85);R.opacity+=(e-R.opacity)*Math.min(1,i*1.5)}let b=nt.wetSheen?.94-d*.36:.94;m.roughness+=(b-m.roughness)*Math.min(1,i*1.5);let x=nt.godRays&&l>.22&&d<.48?(.095+u*.085)*Math.min(1,l*1.35)*(1-d*1.6):0;if(rt.visible=x>.015,rt.visible){it.opacity=x,it.color.set(`#fff3c4`).lerp(new Y(`#ffb870`),u*.65);let e=Math.max(-.62,Math.min(.62,-c*.56+(c>=0?-.18:.18)));for(let t of at){let n=r.x+t.ox+Math.sin(v*.2+t.phase)*2.5,i=r.z+t.oz+Math.cos(v*.18+t.phase)*2.5,a=w2(n,i);t.mesh.position.set(n,a+16,i),t.mesh.rotation.z=e}}let S=E2(r.x,r.z),w=t>=4.5&&t<=9.2?Math.sin((t-4.5)/4.7*Math.PI):0,T=S===`swamp`?.34:w*.26+(S===`river`||S===`lake`?.12:0);if(ot.visible=nt.mist&&T>.03,ot.visible)for(let e of ct){e.phase+=i*e.driftSpeed;let t=r.x+e.ox+Math.sin(e.phase*.4)*6,n=r.z+e.oz+Math.cos(e.phase*.35)*6,a=Math.max(0,w2(t,n));e.sprite.position.set(t,a+2.6+Math.sin(e.phase)*.6,n),e.sprite.material.opacity=T*(.7+.3*Math.sin(e.phase*.8))}let E=nt.fireflies?Math.max(0,(1-l)*(1-d*.6)):0;if(lt.visible=E>.08,lt.visible)for(let e of dt){e.phase+=i*2.2;let t=r.x+e.ox+Math.sin(e.phase*.7)*2.6,n=r.z+e.oz+Math.cos(e.phase*.6)*2.6,a=Math.max(0,w2(t,n));e.sprite.position.set(t,a+e.baseY+Math.sin(e.phase*1.4)*.65,n),e.sprite.material.opacity=E*(.35+.65*Math.max(0,Math.sin(e.phase*1.9)))}if(W.visible=d>.35,W.visible){tt.opacity=d*.52,W.position.set(r.x,r.y,r.z);let e=et.attributes.position.array;for(let t=0;t<420;t++)if(e[t*6+1]-=i*(n===`storm`?46:32),e[t*6+4]-=i*(n===`storm`?46:32),e[t*6+1]<-4){let n=34+Math.random()*10;e[t*6+1]=n,e[t*6+4]=n-2.4}et.attributes.position.needsUpdate=!0}for(let e of ue){e.food<e.maxFood&&(e.food=Math.min(e.maxFood,e.food+i*1.4));let t=.25+.75*(e.food/e.maxFood);e.mesh.scale.setScalar(t)}}}}(this.scene,this.preset),this.world.applyGraphicsQuality(this.graphicsPreset),this.ambientLife=new r4(this.scene),this.ambientLife.setEnabled(this.graphicsPreset.ambientLife),this.mode=`menu`,this.paused=!1,this.timeOfDay=9.5,this.daysSurvived=0,this.weather=`clear`,this.weatherTimer=95,this.lightningTimer=14,this.player=null,this.camYaw=0,this.camPitch=.28,this.camDistSmooth=10,this.camShake=0,this.aiDinos=[],this.carcasses=[],this.nests=[],this.footprints=[],this.ripples=[],this.particles=[],this.scentGroup=new J,this.scene.add(this.scentGroup),this.scentSprites=[],this.scentActive=!1,this.scentTimer=0,this.herd={herdId:`player_herd`,alphaId:null,alphaName:``,isPlayerAlpha:!1,playerRank:`Hatchling`,peakRank:`Hatchling`,standing:18,currentOrder:`FOLLOW`,challengeCooldown:0,strayTimer:0,strayWarned:!1,alphaRoutine:`WATER`,alphaRoutineTimer:22,alphaGoal:new q(65,0,55),activeChallenge:null,betaChallengePrompt:null},this.input={moveX:0,moveY:0,sprint:!1,camX:0,camY:0,keys:new Set},this.saveTimer=0,this.hudTimer=0,this.lastFrame=performance.now(),this.rafId=0,this.menuAngle=0,this.idCounter=1,this._spawnWildEcosystem(20),this._bindLifecycleSave(),this.resize(window.innerWidth,window.innerHeight),this._startLoop()}_nextId(e){return`${e}_${this.idCounter++}`}_bindLifecycleSave(){let e=()=>{this.mode===`playing`&&this.player&&this.player.hp>0&&this.saveCurrentLife()};document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`hidden`&&e()}),window.addEventListener(`pagehide`,e),window.addEventListener(`beforeunload`,e)}resize(e,t){let n=Math.max(1,Math.round(e)),r=Math.max(1,Math.round(t));this.renderer.setSize(n,r,!1),this.camera.aspect=n/r,this.camera.updateProjectionMatrix()}applyOptions(e){this.saveState.options={...this.saveState.options,...e},this.audio.applyVolumes(this.saveState.options);let t=p[this.saveState.options.renderDistance||`high`]||p.high;this.preset=t,this.camera.far=t.far,this.camera.updateProjectionMatrix(),this.world.fog.density=t.fogDensity;let n=m[this.saveState.options.graphicsQuality||`high`]||m.high;this.graphicsPreset=n,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,n.pixelRatioCap)),this.world.applyGraphicsQuality(n),this.ambientLife&&this.ambientLife.setEnabled(n.ambientLife),this.player?.rig&&(m2(this.player.rig,n.bumpMaps),h2(this.player.rig,this.player.wetness||0,n.wetSheen));for(let e of this.aiDinos)e.rig&&(m2(e.rig,n.bumpMaps),h2(e.rig,e.wetness||0,n.wetSheen));for(;this.footprints.length>n.maxFootprints;){let e=this.footprints.shift();this.scene.remove(e.mesh)}}startNewLife(e){this.audio.unlock();let t=l[e]||c[0];this._clearPlayerAndHerd();let n=Math.random()*Math.PI*2,r=112+Math.random()*35,i=Math.cos(n)*r,a=Math.sin(n)*r,o=Math.max(1.5,w2(i,a));this.timeOfDay=8.5,this.daysSurvived=0,this.weather=`clear`,this.weatherTimer=110,this.scentActive=!1,this.player=this._createPlayerObject(t,{x:i,y:o,z:a,yaw:0,growth:.02,isAlpha:!1,kills:0}),this._spawnBirthHerd(t,i,a),this.mode=`playing`,this.paused=!1,this.camYaw=this.player.yaw+Math.PI,this.camPitch=.28,this._ensureWildEcosystem(),this._initMutations(null),this.saveCurrentLife(),this._toast(`Hatched as ${t.name}! Follow Alpha ${this.herd.alphaName} to survive.`),this._emitHud()}continueSavedLife(){this.audio.unlock();let e=this.saveState.activeDino;if(!e||!l[e.speciesId])return!1;this._clearPlayerAndHerd();let t=l[e.speciesId];this.timeOfDay=e.timeOfDay??9,this.daysSurvived=e.daysSurvived??0,this.weather=e.weather||`clear`;let n=!!e.herd?.isPlayerAlpha;this.player=this._createPlayerObject(t,{x:e.x??115,y:w2(e.x??115,e.z??30),z:e.z??30,yaw:e.yaw??0,growth:e.growth??.02,hp:e.hp,stamina:e.stamina,hunger:e.hunger,thirst:e.thirst,dietBalance:e.dietBalance,rest:e.rest,bleeding:e.bleeding,brokenLeg:e.brokenLeg,kills:e.kills||0,isAlpha:n}),this.herd={...this.herd,alphaId:null,alphaName:e.herd?.alphaName||t.alphaNames[0],isPlayerAlpha:n,playerRank:e.herd?.playerRank||(n?`Alpha`:`Hatchling`),peakRank:e.herd?.peakRank||`Hatchling`,standing:e.herd?.standing??20,currentOrder:e.herd?.currentOrder||`FOLLOW`,challengeCooldown:e.herd?.challengeCooldown||0,activeChallenge:null,betaChallengePrompt:null};let r=Array.isArray(e.herd?.members)?e.herd.members:[];if(r.length>0)for(let e of r){let r=this._spawnAiDino(t.id,e.x??this.player.x+8,e.z??this.player.z+8,{growth:e.growth??.9,isPlayerHerd:!0,isAlpha:!(!e.isAlpha||n),name:e.name,bond:e.bond??45,standing:e.standing??50});r.isAlpha&&(this.herd.alphaId=r.id,this.herd.alphaName=r.name)}else n||this._spawnBirthHerd(t,this.player.x,this.player.z);return this.mode=`playing`,this.paused=!1,this.mutationPickerOpen=!1,this.camYaw=this.player.yaw+Math.PI,this._ensureWildEcosystem(),this._initMutations(e.mutations?{...e.mutations,sickTimer:e.sickTimer,sickPower:e.sickPower}:null),this._refreshPlayerStats(),this._toast(`Resumed ${t.name} (${a(this.player.growth).label} • ${this.herd.playerRank})`),this._emitHud(),!0}_createPlayerObject(e,t){let n=!!t.isAlpha,r=o(e,t.growth,n),i=d2(e,{isAlpha:n,colorSeed:Math.random(),enableBump:this.graphicsPreset.bumpMaps});return i.root.position.set(t.x,t.y,t.z),i.root.rotation.y=t.yaw||0,i.root.scale.setScalar(r.visualScale),this.scene.add(i.root),{species:e,rig:i,x:t.x,y:t.y,z:t.z,vx:0,vy:0,vz:0,yaw:t.yaw||0,growth:t.growth,stats:r,isAlpha:n,hp:Math.min(r.maxHp,t.hp??r.maxHp),stamina:Math.min(r.maxStamina,t.stamina??r.maxStamina),hunger:t.hunger??88,thirst:t.thirst??88,dietBalance:t.dietBalance??75,rest:t.rest??90,bleeding:t.bleeding??0,brokenLeg:t.brokenLeg??0,resting:!1,burrowed:!1,draggingCarcassId:null,speed:0,kills:t.kills||0,attackCd:0,specialCd:0,attackTimer:0,tailSwipeTimer:0,callTimer:0,grazeTimer:0,stepDist:0,lastStageId:a(t.growth,e).id,inWater:!1,wading:!1,swimming:!1,diving:!1,sinkDepth:0,stamina:r.maxStamina,oxygen:100,headWorldY:t.y||0,headSubmerged:!1,drowning:!1,submerged:!1,diving:!1,sinkDepth:0,oxygen:100,headWorldY:t.y||0,headSubmerged:!1,drowning:!1,flying:!1,altitude:0,flapTimer:0,inThermal:!1,flightPitch:0,flightBank:0,constrictTargetId:null,constrictTimer:0,tuckTimer:0,stompTimer:0}}_rebuildPlayerMeshForAlpha(e){if(!this.player||this.player.isAlpha===e&&this.player.rig.isAlphaVisual===e)return;this.player.isAlpha=e,this.scene.remove(this.player.rig.root);let t=d2(this.player.species,{isAlpha:e,colorSeed:this.player.colorSeed??.5,enableBump:this.graphicsPreset.bumpMaps});t.root.position.set(this.player.x,this.player.y,this.player.z),t.root.rotation.y=this.player.yaw,this.player.stats=o(this.player.species,this.player.growth,e),t.root.scale.setScalar(this.player.stats.visualScale),this.scene.add(t.root),this.player.rig=t,this.player.apexBaseMats=null,this._applyApexVisual()}_rebuildAiMeshForAlpha(e,t){if(e.isAlpha===t&&e.rig.isAlphaVisual===t)return;e.isAlpha=t,this.scene.remove(e.rig.root);let n=d2(e.species,{isAlpha:t,colorSeed:e.colorSeed??.5,enableBump:this.graphicsPreset.bumpMaps});n.root.position.set(e.x,e.y,e.z),n.root.rotation.y=e.yaw,e.stats=o(e.species,e.growth,t),n.root.scale.setScalar(e.stats.visualScale),this.scene.add(n.root),e.rig=n}_clearPlayerAndHerd(){this.player&&(this.scene.remove(this.player.rig.root),this.player=null),this.aiDinos=this.aiDinos.filter(e=>!e.isPlayerHerd||(this.scene.remove(e.rig.root),!1)),this.herd.alphaId=null,this.herd.isPlayerAlpha=!1,this.herd.activeChallenge=null,this.herd.betaChallengePrompt=null,this.herd.standing=18,this.herd.playerRank=`Hatchling`,this.herd.peakRank=`Hatchling`}_spawnBirthHerd(e,t,n){let r=e.alphaNames[Math.floor(Math.random()*e.alphaNames.length)],i=e.isSauropod?2.6:1,a=this._spawnAiDino(e.id,t+9*i,n+6*i,{growth:1.05,isPlayerHerd:!0,isAlpha:!0,name:r,bond:50,standing:90});this.herd.alphaId=a.id,this.herd.alphaName=r,this.herd.isPlayerAlpha=!1,this.herd.playerRank=`Hatchling`,this.herd.peakRank=`Hatchling`,this.herd.standing=18,this.herd.currentOrder=`FOLLOW`,this.herd.alphaRoutine=`WATER`,this.herd.alphaRoutineTimer=18,this._pickNextAlphaGoal(a);let o=[...e.memberNames].sort(()=>Math.random()-.5);e.solitary?this._spawnAiDino(e.id,t-10,n+8,{growth:.58,isPlayerHerd:!0,isAlpha:!1,name:o[0],bond:45,standing:48}):(this._spawnAiDino(e.id,t-8*i,n+7*i,{growth:.72,isPlayerHerd:!0,isAlpha:!1,name:o[0],bond:45,standing:58}),this._spawnAiDino(e.id,t+5*i,n-7*i,{growth:.24,isPlayerHerd:!0,isAlpha:!1,name:o[1],bond:60,standing:28}),(!e.flockSize||e.flockSize>3)&&this._spawnAiDino(e.id,t-5*i,n-5*i,{growth:.05,isPlayerHerd:!0,isAlpha:!1,name:o[2],bond:70,standing:12}))}_spawnWildEcosystem(e){let t=Math.min(e,this.preset.maxAi||28),n=0;for(;this.aiDinos.length<t&&n<t*7;){n++;let e=Math.random()*Math.PI*2,t=70+Math.random()*510,r=Math.cos(e)*t,i=Math.sin(e)*t,a=w2(r,i),o=E2(r,i);if(o===`ocean`||a<-2.2||a>36)continue;let s=u[o]||u.plains,d=l[s[Math.floor(Math.random()*s.length)]]||c[0];if(a<1.2&&!d.isSwimmer&&!d.canFly)continue;let f=Math.random()<.22,p=f?.95+Math.random()*.35:.4+Math.random()*.7;this._spawnAiDino(d.id,r,i,{growth:p,isPlayerHerd:!1,isAlpha:f,name:f?d.alphaNames[Math.floor(Math.random()*d.alphaNames.length)]:d.name})}}_ensureWildEcosystem(){let e=this.aiDinos.filter(e=>!e.isPlayerHerd).length,t=Math.max(0,(this.preset.maxAi||28)-4-e);t>0&&this._spawnWildEcosystem(this.aiDinos.length+t)}_spawnWildEcosystem(e){let t=Math.min(e,this.preset.maxAi||28),n=0;for(;this.aiDinos.length<t&&n<t*7;){n++;let e=Math.random()*Math.PI*2,t=70+Math.random()*510,r=Math.cos(e)*t,i=Math.sin(e)*t,a=w2(r,i),o=E2(r,i);if(o===`ocean`||a<-2.2||a>36)continue;let s=u[o]||u.plains,d=l[s[Math.floor(Math.random()*s.length)]]||c[0];if(a<1.2&&!d.isSwimmer&&!d.canFly)continue;let f=Math.random()<.22,p=f?.95+Math.random()*.35:.4+Math.random()*.7;this._spawnAiDino(d.id,r,i,{growth:p,isPlayerHerd:!1,isAlpha:f,name:f?d.alphaNames[Math.floor(Math.random()*d.alphaNames.length)]:d.name})}}_ensureWildEcosystem(){let e=this.aiDinos.filter(e=>!e.isPlayerHerd).length,t=Math.max(0,(this.preset.maxAi||28)-4-e);t>0&&this._spawnWildEcosystem(this.aiDinos.length+t)}_spawnAiDino(e,t,n,r={}){let i=l[e]||c[0],a=r.growth??.85,s=!!r.isAlpha,u=o(i,a,s),d=Math.max(-.5,w2(t,n)),f=d2(i,{isAlpha:s,colorSeed:Math.random(),enableBump:this.graphicsPreset.bumpMaps});f.root.position.set(t,d,n),f.root.scale.setScalar(u.visualScale),this.scene.add(f.root);let p={id:this._nextId(`ai`),species:i,rig:f,name:r.name||i.name,isPlayerHerd:!!r.isPlayerHerd,isAlpha:s,growth:a,stats:u,x:t,y:d,z:n,yaw:Math.random()*Math.PI*2,speed:0,hp:u.maxHp,hunger:75+Math.random()*20,thirst:75+Math.random()*20,bleeding:0,brokenLeg:0,resting:!1,bond:r.bond??40,standing:r.standing??(s?90:35),state:`ROAM`,stateTimer:4+Math.random()*10,goalX:t+(Math.random()-.5)*40,goalZ:n+(Math.random()-.5)*40,targetId:null,attackCd:0,attackTimer:0,tailSwipeTimer:0,callTimer:0,grazeTimer:0,flying:!!(i.canFly&&!r.isPlayerHerd&&Math.random()<.65),flightAlt:i.canFly?18+Math.random()*16:0,swimming:!1,constricting:!1,tucked:!1,stompTimer:0,lodTick:Math.random()*.25};return this.aiDinos.push(p),p}_initMutations(e){let t=this.player;t&&(t.mut=function(e){let t={stacks:{},granted:[],pending:[],offers:{},picksPerStage:3};if(!e||typeof e!=`object`)return t;if(e.stacks&&typeof e.stacks==`object`)for(let[n,r]of Object.entries(e.stacks)){let e=h4[n],i=Math.floor(Number(r)||0);e&&i>0&&(t.stacks[n]=Math.min(i,e.maxStacks))}Array.isArray(e.granted)&&(t.granted=[...new Set(e.granted.filter(e=>typeof e==`string`))]);let n=Math.floor(Number(e.picksPerStage));return t.picksPerStage=n>0?n:1,Array.isArray(e.pending)&&(t.pending=e.pending.filter(e=>e&&typeof e.id==`string`).map(e=>{let t={id:e.id,label:e.label||e.id,apex:!!e.apex},r=Math.floor(Number(e.number));return r>0?t.number=r:n>0||(t.number=1),t})),t}(e),t.sickTimer=Number(e?.sickTimer)||0,t.sickPower=Number(e?.sickPower)||0,t.adrenalTimer=0,t.adrenalCd=0,t.chargeBurstTimer=0,t.rallyTimer=0,t.combatTimer=0,b4(t.mut,t.growth,t.species),this._applyApexVisual(),this._syncMutationPrompt())}mutStacks(e){return this.player?.mut?.stacks?.[e]||0}mutVal(e){return _4(e,this.mutStacks(e))}getMutationSummary(){let e=this.player;return!e||!e.mut?null:{owned:S4(e.mut.stacks).map(e=>({...e,category:h4[e.id].category,maxStacks:h4[e.id].maxStacks,effect:v4(e.id,e.stacks)})),pending:e.mut.pending.map(e=>({...e})),stage:a(e.growth,e.species).label,speciesId:e.species.id}}_syncMutationPrompt(){this.cb.onMutationState&&this.cb.onMutationState(this.getMutationSummary())}getCurrentMutationOffer(){let e=this.player;if(!e||!e.mut||!e.mut.pending.length)return null;let t=e.mut.pending[0],n=x4(e.growth,t);return{pick:{...t},remaining:e.mut.pending.length,pickNumber:t.number||1,picksPerStage:3,apexUnlocked:n,choices:function(e){return m4.filter(t=>y4(t,e))}(e.species).map(e=>{let t=e.id,r=this.mutStacks(t),i=r>=e.maxStacks,a=!(!e.apex||n),o=Math.min(e.maxStacks,r+1);return{id:t,name:e.name,icon:e.icon,category:e.category,categoryLabel:a4[e.category].label,color:a4[e.category].color,apex:!!e.apex,locked:a,maxed:i,currentStacks:r,nextStacks:o,maxStacks:e.maxStacks,stackLabel:i?`MAX`:`Stack `+s4(o),effect:v4(t,o),currentEffect:r>0?v4(t,r):null}})}}openMutationPicker(){if(!this.player||this.mode!==`playing`)return null;let e=this.getCurrentMutationOffer();return e?(this.mutationPickerOpen=!0,this.paused=!0,e):null}closeMutationPicker(){this.mutationPickerOpen=!1,this.mode===`playing`&&(this.paused=!1)}chooseMutation(e){let t=this.player;if(!t||!t.mut||!t.mut.pending.length)return!1;let n=t.mut.pending[0],r=Object.prototype.hasOwnProperty.call(h4,e)?h4[e]:null;if(!r||!y4(r,t.species)||r.apex&&!x4(t.growth,n))return!1;let i=this.mutStacks(e);if(i>=r.maxStacks)return!1;if(t.mut.stacks[e]=i+1,t.mut.pending.shift(),t.mut.offers={},r.id===`primordial_vigor`){let e=t.stats.maxHp;this._refreshPlayerStats(),t.hp+=Math.max(0,t.stats.maxHp-e)}return this._applyApexVisual(),this.saveCurrentLife(),this._toast((i>0?r.name+` stacked to `+s4(i+1):`Mutation gained: `+r.name)+`!`),this._syncMutationPrompt(),this._emitHud(),!0}_refreshPlayerStats(){let e=this.player;if(!e)return;let t=o(e.species,e.growth,e.isAlpha),n=this.mutVal(`primordial_vigor`);n>0&&(t.maxHp=Math.round(t.maxHp*(1+n))),e.stats=t}_applyApexVisual(){let e=this.player;if(!e||!e.rig)return;let t=Object.keys(e.mut?.stacks||{}).filter(t=>h4[t]?.apex&&e.mut.stacks[t]>0),n=e.rig.skinMats||[];if(e.apexBaseMats||(e.apexBaseMats=n.map(e=>({color:e.color.clone(),emissive:e.emissive?e.emissive.clone():null,emissiveIntensity:e.emissiveIntensity}))),n.forEach((t,n)=>{let r=e.apexBaseMats[n];r&&(t.color.copy(r.color),r.emissive&&t.emissive&&t.emissive.copy(r.emissive),t.emissiveIntensity=r.emissiveIntensity)}),e.apexVisual=t.length?t[t.length-1]:null,t.length)for(let r of t){let i=h4[r].visual,a=Math.min(.62,.38+.12*(e.mut.stacks[r]-1)+.06*(t.length-1));n.forEach(t=>{t.color.lerp(new Y(i.tint),a),t.emissive&&(t.emissive.lerp(new Y(i.emissive),.85),t.emissiveIntensity=Math.max(t.emissiveIntensity||0,.32+.12*e.mut.stacks[r]))})}}_damagePlayer(e){let t=this.player;if(!t)return;let n=this.mutVal(`thick_hide`)+this.mutVal(`titan_hide`);n=Math.min(.35,n);let r=e*(1-n);t.tuckTimer>0&&(r*=.4),t.hp-=r,t.combatTimer=8}_updateMutations(e){let t=this.player;if(!t||!t.mut)return;b4(t.mut,t.growth,t.species).length&&(this.saveCurrentLife(),this._syncMutationPrompt()),t.combatTimer=Math.max(0,(t.combatTimer||0)-e),t.adrenalCd=Math.max(0,(t.adrenalCd||0)-e),t.adrenalTimer=Math.max(0,(t.adrenalTimer||0)-e),t.chargeBurstTimer=Math.max(0,(t.chargeBurstTimer||0)-e),t.rallyTimer=Math.max(0,(t.rallyTimer||0)-e);let n=this.mutVal(`adrenal_surge`);n>0&&t.hp>0&&t.hp<t.stats.maxHp*.3&&t.adrenalCd<=0&&t.adrenalTimer<=0&&(t.adrenalTimer=5+n*10,t.adrenalCd=Math.round(50-n*45)+t.adrenalTimer,this._toast(`Adrenal Surge!`),this._spawnBreathPuff(t.x,t.y+1.6*t.stats.visualScale,t.z,`#fde047`,!0));for(let t of this.aiDinos)t.rallyTimer>0&&(t.rallyTimer=Math.max(0,t.rallyTimer-e)),t.primalFearTimer>0&&(t.primalFearTimer=Math.max(0,t.primalFearTimer-e));if(t.sickTimer>0&&(t.sickTimer=Math.max(0,t.sickTimer-e),t.hp-=e*.9*(t.sickPower||1),t.hunger=Math.max(0,t.hunger-e*.25*(t.sickPower||1)),t.hp<=0)){this._handlePlayerDeath(`Succumbed to sickness`);return}let r=this.mutVal(`primordial_vigor`);r>0&&!t.resting&&t.bleeding<=0&&t.hunger>20&&t.thirst>20&&(t.hp=Math.min(t.stats.maxHp,t.hp+e*t.stats.maxHp*.006*(r/.15)));for(let n of this.aiDinos)n.crippleTimer>0&&(n.crippleTimer=Math.max(0,n.crippleTimer-e)),n.poisonTimer>0&&n.hp>0&&(n.poisonTimer=Math.max(0,n.poisonTimer-e),n.hp-=e*(n.poisonDps||0),n.poisonFx=(n.poisonFx||0)-e,n.poisonFx<=0&&(n.poisonFx=.6,this._spawnBreathPuff(n.x,n.y+1.2*n.stats.visualScale,n.z,`#84cc16`,!1)),n.hp<=0&&this._damageAi(n,0,0,!1,t));let i=this.mutVal(`social_bonding`);if(i>0)for(let n of this.aiDinos)!n.isPlayerHerd||n.hp<=0||Math.hypot(n.x-t.x,n.z-t.z)<22&&(n.hp=Math.min(n.stats.maxHp,n.hp+e*n.stats.maxHp*.01*(i/.2)*.6));let a=this.timeOfDay>=19.2||this.timeOfDay<5.6,o=this.mutVal(`night_eyes`),s=1.16+(a&&o>0?o*1.5:0);this.renderer.toneMappingExposure+=(s-this.renderer.toneMappingExposure)*Math.min(1,e*3),a&&o>0&&this.world?.fog&&(this.world.fog.density*=Math.max(.45,1-o*.55))}_applySickness(e){let t=this.player;if(this.mutStacks(`gut_flora`)>=3||this.mutVal(`gut_flora`)>=.8){this._toast(`Gut Flora shrugged off the `+e+`.`);return}let n=this.mutVal(`gut_flora`),r=Math.max(.1,1-n);t.sickTimer=Math.max(t.sickTimer||0,28*r),t.sickPower=r,this._toast(`Sick from `+e+`! Hunger drains faster.`)}_mutationMoveMult(e,t,n){let r=1;r*=1+this.mutVal(`featherweight`),(e.wading||e.swimming||e.submerged)&&(r*=1+this.mutVal(`webbed_feet`));let i=0;t===`mud`&&(i=Math.max(i,.14)),e.wading&&(i=Math.max(i,.12));let a=Math.sin(e.yaw)*2.5,o=Math.cos(e.yaw)*2.5,s=(w2(e.x+a,e.z+o)-w2(e.x,e.z))/2.5;if(s>.18&&(i=Math.max(i,Math.min(.28,(s-.18)*.7))),i>0){let e=Math.min(1,this.mutStacks(`sure_footed`)>=3?1:this.mutVal(`sure_footed`));r*=1-i*(1-e)}return e.chargeBurstTimer>0&&(r*=1+this.mutVal(`enlarged_thighs`)*.7),e.adrenalTimer>0&&(r*=1+this.mutVal(`adrenal_surge`)),Math.min(1.75,r)}_mutationAttackMods(e,t){let n=1+this.mutVal(`apex_fury`);t===`bite`&&(n*=1+this.mutVal(`hypertrophic_jaw`)),e.adrenalTimer>0&&(n*=1+this.mutVal(`adrenal_surge`)*.9);let r=1+(t===`bite`?this.mutVal(`serrated_teeth`):0),i=t===`bite`?1+this.mutVal(`hypertrophic_jaw`)*.6:1;return{dmg:n,bleed:r,cd:i}}_applyMutationOnHit(e,t){let n=this.player;if(!e||e.hp<=0||!n)return;let r=this.mutVal(`venom_glands`);if(r>0&&t!==`blunt`){let t=n.species.id===`dilophosaurus`?1.5:1;e.poisonDps=n.stats.biteDamage*r*t,e.poisonTimer=6}let i=this.mutVal(`bone_breaker`);i>0&&t===`blunt`&&(e.crippleTimer=4+i*6,e.crippleSlow=Math.min(.6,i),this._toast(e.species.name+` is crippled!`))}saveCurrentLife(){if(!this.player||this.player.hp<=0)return!1;let e=this.aiDinos.filter(e=>e.isPlayerHerd&&e.hp>0).map(e=>({name:e.name,x:Math.round(e.x*10)/10,z:Math.round(e.z*10)/10,growth:Number(e.growth.toFixed(4)),isAlpha:e.isAlpha,bond:Math.round(e.bond),standing:Math.round(e.standing)}));return this.saveState.activeDino={speciesId:this.player.species.id,x:Math.round(this.player.x*10)/10,z:Math.round(this.player.z*10)/10,yaw:Number(this.player.yaw.toFixed(3)),growth:Number(this.player.growth.toFixed(5)),hp:Math.round(this.player.hp),stamina:Math.round(this.player.stamina),hunger:Math.round(this.player.hunger),thirst:Math.round(this.player.thirst),dietBalance:Math.round(this.player.dietBalance),rest:Math.round(this.player.rest),bleeding:Math.round(this.player.bleeding),brokenLeg:Number(this.player.brokenLeg.toFixed(1)),kills:this.player.kills,mutations:this.player.mut?{stacks:{...this.player.mut.stacks},granted:[...this.player.mut.granted],picksPerStage:this.player.mut.picksPerStage,pending:this.player.mut.pending.map(e=>({...e})),offers:{}}:void 0,sickTimer:Number((this.player.sickTimer||0).toFixed(1)),sickPower:Number((this.player.sickPower||0).toFixed(2)),timeOfDay:Number(this.timeOfDay.toFixed(2)),daysSurvived:Number(this.daysSurvived.toFixed(2)),weather:this.weather,herd:{alphaName:this.herd.alphaName,isPlayerAlpha:this.herd.isPlayerAlpha,playerRank:this.herd.playerRank,peakRank:this.herd.peakRank,standing:Math.round(this.herd.standing),currentOrder:this.herd.currentOrder,challengeCooldown:Math.round(this.herd.challengeCooldown),members:e}},y(this.saveState)}restAndQuitToMenu(){this.player&&this.player.hp>0&&(this.player.resting=!0,this.saveCurrentLife()),this.mode=`menu`,this.paused=!1,this.scentActive=!1,this._clearScentSprites(),this._toast(`Saved safely in Rest.`)}_handlePlayerDeath(e){if(this.mode===`dead`||!this.player)return;this.mode=`dead`,this.paused=!1,this.mutationPickerOpen=!1,this.scentActive=!1,this._clearScentSprites();let t=a(this.player.growth),n=function(e,t){let n={id:`life_${Date.now()}_${Math.floor(Math.random()*9999)}`,speciesId:t.speciesId,speciesName:t.speciesName,diet:t.diet,stageLabel:t.stageLabel,sizeMult:Number((t.sizeMult||.3).toFixed(2)),weightKg:Math.round(t.weightKg||10),daysSurvived:Number((t.daysSurvived||0).toFixed(1)),kills:t.kills||0,peakRank:t.peakRank||`Hatchling`,causeOfDeath:t.causeOfDeath||`Perished in the wild`,mutations:Array.isArray(t.mutations)?t.mutations:[],diedAt:new Date().toISOString()};return e.activeDino=null,e.legacy=[n,...e.legacy||[]].slice(0,50),y(e),n}(this.saveState,{speciesId:this.player.species.id,speciesName:this.player.species.name,diet:this.player.species.diet,stageLabel:t.label,sizeMult:this.player.stats.sizeMult,weightKg:this.player.stats.weightKg,daysSurvived:this.daysSurvived,kills:this.player.kills,peakRank:this.herd.peakRank,causeOfDeath:e,mutations:S4(this.player.mut?.stacks)});this.cb.onDeath&&this.cb.onDeath(n)}_adjustStanding(e,t=``){if(!this.player)return;e>0&&(e*=1+this.mutVal(`social_bonding`)),this.herd.standing=Math.max(0,Math.min(100,this.herd.standing+e));let n=this.herd.playerRank;this.herd.isPlayerAlpha?this.herd.playerRank=`Alpha`:this.player.growth<.15?this.herd.playerRank=`Hatchling`:this.player.growth>=.45&&this.herd.standing>=60?this.herd.playerRank=`Beta`:(this.player.growth>=.15||this.herd.standing>=25)&&(this.herd.playerRank=`Member`);let r=[`Hatchling`,`Member`,`Beta`,`Alpha`];if(r.indexOf(this.herd.playerRank)>r.indexOf(this.herd.peakRank)&&(this.herd.peakRank=this.herd.playerRank),t&&Math.abs(e)>=5){let n=e>0?`+`:``;this._toast(`${n}${Math.round(e)} Standing (${t})`)}n!==this.herd.playerRank&&(this._toast(`Rank reached: ${this.herd.playerRank}!`),this.cb.onRankChange&&this.cb.onRankChange(this.herd.playerRank))}canChallengeAlpha(){if(!this.player||this.herd.isPlayerAlpha||this.herd.activeChallenge||this.player.growth<.45||this.herd.standing<70||this.herd.challengeCooldown>0)return!1;let e=this._getAlphaAi();return!!(e&&e.hp>0)}_getAlphaAi(){return this.herd.alphaId&&this.aiDinos.find(e=>e.id===this.herd.alphaId&&e.hp>0)||null}startAlphaChallenge(e=null){if(!this.player)return!1;let t=e||this._getAlphaAi();if(!t||t.hp<=0||!e&&!this.canChallengeAlpha())return!1;if(this.player.resting=!1,this.herd.betaChallengePrompt=null,Math.hypot(t.x-this.player.x,t.z-this.player.z)>14){let e=Math.atan2(this.player.z-t.z,this.player.x-t.x);t.x=this.player.x-Math.cos(e)*9,t.z=this.player.z-Math.sin(e)*9,t.y=w2(t.x,t.z)}let n=this.player.species;return this.herd.activeChallenge={rivalId:t.id,rivalName:t.name,contestType:n.contestType,contestName:n.contestName,dominance:46,timer:18,maxTimer:18,isDefending:!!e,pushTimer:0},t.state=`CHALLENGE`,this.audio.playCall(`THREATEN`,n,this.player.stats.sizeMult,this.player.isAlpha,0),this._spawnBreathPuff(this.player.x,this.player.y+this.player.species.baseHeight*this.player.stats.visualScale*.7,this.player.z,`#fde047`,!0),this._spawnBreathPuff(t.x,t.y+t.species.baseHeight*t.stats.visualScale*.7,t.z,`#f97316`,!0),this._toast(`${n.contestName} vs ${t.name}! Strike or Roar to dominate!`),this._emitHud(),!0}performChallengeClash(e=16){let t=this.herd.activeChallenge;if(!t||!this.player)return!1;let n=Math.max(.75,Math.min(1.5,this.player.stats.sizeMult));t.dominance=Math.min(100,t.dominance+e*n),this.player.attackTimer=.45,this.player.callTimer=.55,this.audio.playAttack(!0);let r=this.aiDinos.find(e=>e.id===t.rivalId),i=r?(this.player.x+r.x)*.5:this.player.x,a=r?(this.player.z+r.z)*.5:this.player.z,o=w2(i,a)+1.8*this.player.stats.visualScale;return this._spawnBreathPuff(i,o,a,`#fbbf24`,!0),t.dominance>=100&&this._resolveChallenge(!0),this._emitHud(),!0}_resolveChallenge(e){let t=this.herd.activeChallenge;if(!t||!this.player)return;let n=this.aiDinos.find(e=>e.id===t.rivalId);this.herd.activeChallenge=null,e?(n&&(this._rebuildAiMeshForAlpha(n,!1),n.state=`ROAM`,n.standing=58),this.herd.isPlayerAlpha=!0,this.herd.alphaId=`player`,this.herd.alphaName=`You`,this.herd.playerRank=`Alpha`,this.herd.peakRank=`Alpha`,this.herd.standing=Math.max(82,this.herd.standing),this._rebuildPlayerMeshForAlpha(!0),this.audio.playCall(`BROADCAST`,this.player.species,this.player.stats.sizeMult,!0,0),this._spawnBreathPuff(this.player.x,this.player.y+2.2*this.player.stats.visualScale,this.player.z,`#fde047`,!0),this._toast(`Victory! You are now the ALPHA! Pack Orders unlocked.`),this.cb.onRankChange&&this.cb.onRankChange(`Alpha`)):(n&&(n.state=`ROAM`),t.isDefending?(this.herd.isPlayerAlpha=!1,this._rebuildPlayerMeshForAlpha(!1),n&&(this._rebuildAiMeshForAlpha(n,!0),this.herd.alphaId=n.id,this.herd.alphaName=n.name),this.herd.standing=40,this.herd.playerRank=`Member`,this.herd.challengeCooldown=60,this._toast(`${t.rivalName} claimed Alpha! Rebuild Standing to challenge again.`)):(this._adjustStanding(-18,`Lost challenge`),this.herd.challengeCooldown=60,this._toast(`Defeated by Alpha ${t.rivalName}. Standing -18 (60s cooldown).`))),this.saveCurrentLife(),this._emitHud()}_handleAlphaDeathSuccession(){if(this.herd.isPlayerAlpha||!this.player)return;let e=this.aiDinos.filter(e=>e.isPlayerHerd&&e.hp>0).reduce((e,t)=>!e||t.standing>e.standing?t:e,null);!e||this.herd.standing>=e.standing?(this.herd.isPlayerAlpha=!0,this.herd.alphaId=`player`,this.herd.alphaName=`You`,this.herd.playerRank=`Alpha`,this.herd.peakRank=`Alpha`,this._rebuildPlayerMeshForAlpha(!0),this._toast(`The Alpha has fallen! Leadership passes to YOU — Pack Orders unlocked!`),this.cb.onRankChange&&this.cb.onRankChange(`Alpha`)):(this._rebuildAiMeshForAlpha(e,!0),this.herd.alphaId=e.id,this.herd.alphaName=e.name,this._toast(`The Alpha fell! ${e.name} has taken leadership of the herd.`)),this.saveCurrentLife()}setPackOrder(e){return this.herd.isPlayerAlpha?(this.herd.currentOrder=e,this.audio.playCall(`BROADCAST`,this.player.species,this.player.stats.sizeMult,!0,0),this._spawnBreathPuff(this.player.x,this.player.y+1.8*this.player.stats.visualScale,this.player.z,`#fde047`,!0),this._toast(`Pack Order: ${e}`),this._emitHud(),!0):(this._toast(`Only the Alpha can issue orders. Earn Standing to challenge ${this.herd.alphaName}.`),!1)}triggerFlap(){if(this.mode!==`playing`||!this.player||!this.player.species.canFly)return!1;let e=this.player;if(this.audio.unlock(),e.resting=!1,e.burrowed=!1,!e.flying){if(e.stamina<12)return this._toast(`Not enough stamina for vault takeoff!`),!1;e.stamina=Math.max(0,e.stamina-18),e.flying=!0,e.vy=13.5,e.y+=2.2,e.flapTimer=.55;let t=Math.sin(e.yaw),n=Math.cos(e.yaw);return e.vx=t*e.stats.glideSpeed,e.vz=n*e.stats.glideSpeed,this.audio.playAttack(!1),this._spawnDustPuff(e.x,w2(e.x,e.z),e.z,`sand`,e.stats.visualScale*1.4),this._toast(`Vaulted into flight! Tap FLAP to climb or ride hill thermals.`),this._emitHud(),!0}return e.stamina<6?(this._toast(`Low stamina — glide or find a hill thermal!`),!1):(e.stamina=Math.max(0,e.stamina-10),e.vy=Math.min(15.5,Math.max(e.vy,0)+9.5),e.flapTimer=.48,this.audio.playFootstep(.6,`grass`,!0),this._emitHud(),!0)}triggerLand(){if(this.mode!==`playing`||!this.player||!this.player.flying)return!1;let e=this.player;return e.vy=-12,this._toast(`Descending to land...`),!0}triggerAttack(){if(this._specialKindActive=null,this.mode!==`playing`||!this.player)return!1;if(this.audio.unlock(),this.herd.activeChallenge)return this.performChallengeClash(17);if(this.player.attackCd>0)return!1;let e=this.player,t=e.species;if(e.resting=!1,e.burrowed=!1,e.attackCd=t.isSauropod?1.05:.72,e.attackTimer=.42,(t.id===`stegosaurus`||t.id===`ankylosaurus`||t.id===`dreadnoughtus`)&&(e.tailSwipeTimer=.55),t.id===`argentinosaurus`&&(e.stompTimer=.65,this.camShake=Math.max(this.camShake,.55)),this.audio.playAttack(e.stats.weightKg>2e3),e.flying){if(T2(e.x,e.z)>.1&&+e.y<7.5)return e.hunger=Math.min(100,e.hunger+24),e.dietBalance=Math.min(100,e.dietBalance+12),this._spawnWaterSplash(e.x,e.z,e.stats.visualScale),this._toast(`Swoop-snatched a fish from the water! (+24 Hunger)`),this._emitHud(),!0;let n=this._findNearestAi(e.x,e.z,e.stats.attackReach*1.8,t=>!t.isPlayerHerd&&Math.abs(t.y-e.y)<8);if(n){if(n.stats.weightKg>450)return this._toast(`Cannot fight large ${n.species.name} while airborne — target small prey or fish!`),!0;let r=this._mutationAttackMods(e,`bite`);this._damageAi(n,e.stats.biteDamage*1.15*r.dmg,t.bleedPower*r.bleed,!1,e),this._applyMutationOnHit(n,`bite`),this._spawnBreathPuff(n.x,n.y+1.2,n.z,`#ef4444`,!1),this._toast(`Swoop-snapped ${n.species.name}!`)}return!0}let n=t.id===`ankylosaurus`||t.id===`dreadnoughtus`;e._attackKind=[`stegosaurus`,`ankylosaurus`,`dreadnoughtus`,`argentinosaurus`,`triceratops`,`pachycephalosaurus`,`carnotaurus`].includes(t.id)?`blunt`:`bite`;let r=this._mutationAttackMods(e,e._attackKind);e.attackCd*=r.cd;let i=this._dealMeleeHit(e,e.stats.biteDamage*r.dmg,t.bleedPower*r.bleed,t.id===`ankylosaurus`?1.15:1,n);return i&&this._applyMutationOnHit(i,e._attackKind),i&&(this._spawnBreathPuff(i.x,i.y+1.4*i.stats.visualScale,i.z,`#ef4444`,!1),t.id===`ankylosaurus`&&this._toast(`Tail-club fractured ${i.species.name}'s leg!`)),!0}triggerSpecial(){if(this.mode!==`playing`||!this.player)return!1;if(this.audio.unlock(),this.herd.activeChallenge)return this.performChallengeClash(24);if(this.player.specialCd>0)return!1;let e=this.player.species;this.player.resting=!1,this.player.specialCd=e.specialCooldown,this._specialKindActive=[`carnotaurus`,`pachycephalosaurus`,`stegosaurus`,`ankylosaurus`,`triceratops`,`argentinosaurus`,`dreadnoughtus`].includes(e.id)?`blunt`:`bite`,this.mutStacks(`enlarged_thighs`)>0&&[`carnotaurus`,`pachycephalosaurus`,`triceratops`,`utahraptor`,`allosaurus`,`tyrannosaurus`].includes(e.id)&&(this.player.chargeBurstTimer=2.5+this.mutVal(`enlarged_thighs`)*4),this.player.stamina=Math.max(0,this.player.stamina-18);let t=Math.sin(this.player.yaw),n=Math.cos(this.player.yaw);if(e.id===`hypsilophodon`)return this.player.burrowed=!this.player.burrowed,this.player.stamina=Math.min(this.player.stats.maxStamina,this.player.stamina+30),this._toast(this.player.burrowed?`Burrowed in brush — hidden from predators!`:`Emerged from brush.`),!0;if(e.id===`parasaurolophus`)return this.player.callTimer=.9,this.audio.playCall(`BROADCAST`,e,this.player.stats.sizeMult,this.player.isAlpha,0),this._spawnBreathPuff(this.player.x,this.player.y+2.5*this.player.stats.visualScale,this.player.z,`#38bdf8`,!0),this.player.stamina=Math.min(this.player.stats.maxStamina,this.player.stamina+35),this._adjustStanding(8,`Herd alert call`),this._toast(`Resonant Crest Call! Herd stamina restored & predators spotted.`),!0;if(e.id===`quetzalcoatlus`)return this.player.specialCd=.35,this.triggerFlap();if(e.id===`titanoboa`){let e=this._findNearestAi(this.player.x,this.player.z,this.player.stats.attackReach*1.5,e=>!e.isPlayerHerd);return e?(this.player.constrictTargetId=e.id,this.player.constrictTimer=4.5,this.player.attackTimer=.6,this._damageAi(e,this.player.stats.biteDamage*.6,6,!1,this.player),this._toast(`Coiled around ${e.species.name} — Constricting!`)):(this.player.specialCd=1.5,this._toast(`Move closer to prey to Constrict!`)),!0}if(e.id===`spinosaurus`){let r=T2(this.player.x,this.player.z)>.08||[`river`,`lake`,`swamp`].includes(E2(this.player.x,this.player.z));this.player.attackTimer=.55,this.audio.playAttack(!0);let i=this._dealMeleeHit(this.player,this.player.stats.biteDamage*1.45,e.bleedPower*1.7,1.3,!1);return i?(this._spawnBreathPuff(i.x,i.y+1.8*i.stats.visualScale,i.z,`#f97316`,!0),this._toast(`River Claw Slash tore into ${i.species.name}!`)):r&&(this.player.hunger=Math.min(100,this.player.hunger+30),this.player.dietBalance=Math.min(100,this.player.dietBalance+14),this._spawnWaterSplash(this.player.x+t*3,this.player.z+n*3,this.player.stats.visualScale),this._toast(`Caught a giant river fish! (+30 Hunger)`),this._emitHud()),!0}if(e.id===`ankylosaurus`){this.player.tailSwipeTimer=.72,this.player.tuckTimer=4.5,this.audio.playAttack(!0);let e=this._dealMeleeHit(this.player,this.player.stats.biteDamage*1.55,8,1.4,!0);return e?(this._spawnBreathPuff(e.x,e.y+1.4*e.stats.visualScale,e.z,`#f59e0b`,!0),this._toast(`Tail-Club shattered ${e.species.name}'s leg! Armor Tucked (-60% dmg).`)):this._toast(`Armor Tucked! Incoming damage reduced by 60%.`),this._emitHud(),!0}if(e.id===`carnotaurus`){this.player.vx+=t*22,this.player.vz+=n*22,this.player.attackTimer=.55,this.audio.playAttack(!0);let r=this._dealMeleeHit(this.player,this.player.stats.biteDamage*1.5,e.bleedPower*1.3,1.45,!0);return r&&(r.x+=t*4.5,r.z+=n*4.5,this._spawnBreathPuff(r.x,r.y+1.6*r.stats.visualScale,r.z,`#f97316`,!0),this._toast(`Bull-Horn Ram slammed ${r.species.name}!`)),!0}if(e.isSauropod){this.camShake=Math.max(this.camShake,.9),this.audio.playAttack(!0),e.id===`argentinosaurus`?(this.player.stompTimer=.85,this._spawnDustPuff(this.player.x+t*5,this.player.y,this.player.z+n*5,`dirt`,this.player.stats.visualScale*1.8)):this.player.tailSwipeTimer=.85;let r=this._dealMeleeHit(this.player,this.player.stats.biteDamage*1.6,e.bleedPower,1.4,!0);return r?(this._spawnBreathPuff(r.x,r.y+2,r.z,`#f59e0b`,!0),this._toast(`${e.specialName} crushed ${r.species.name}!`)):this._toast(`${e.specialName} shook the ground!`),!0}if(e.id===`dilophosaurus`){this.player.callTimer=.65,this.player.attackTimer=.4,this.audio.playAttack(!1),this._spawnBreathPuff(this.player.x+t*3.5,this.player.y+1.8*this.player.stats.visualScale,this.player.z+n*3.5,`#84cc16`,!0);let e=this._findNearestAi(this.player.x+t*7,this.player.z+n*7,13,e=>!e.isPlayerHerd);return e&&(this._damageAi(e,this.player.stats.biteDamage*.85,16,!0,this.player),this._toast(`Venom Spit hit ${e.species.name}!`)),!0}this.player.vx+=t*14,this.player.vz+=n*14,this.player.attackTimer=.55,e.id===`stegosaurus`&&(this.player.tailSwipeTimer=.65),e.id===`tyrannosaurus`?(this.player.callTimer=.9,this.audio.playCall(`THREATEN`,e,this.player.stats.sizeMult,this.player.isAlpha,0),this._spawnBreathPuff(this.player.x,this.player.y+3.5*this.player.stats.visualScale,this.player.z,`#f59e0b`,!0)):this.audio.playAttack(!0);let r=e.id===`tyrannosaurus`||e.id===`pachycephalosaurus`||e.id===`triceratops`,i=this._dealMeleeHit(this.player,this.player.stats.biteDamage*1.55,e.bleedPower*1.6,1.35,r);return i&&(this._spawnBreathPuff(i.x,i.y+1.6*i.stats.visualScale,i.z,`#f97316`,!0),this._toast(`${e.specialName} struck ${i.species.name}!`)),!0}triggerEatOrDrink(){if(this.mode!==`playing`||!this.player)return!1;this.audio.unlock(),this.player.resting=!1;let e=T2(this.player.x,this.player.z)>.02||w2(this.player.x,this.player.z)<2.2,t=this.player.species.diet===`carnivore`?this.carcasses.find(e=>e.meat>0&&Math.hypot(e.x-this.player.x,e.z-this.player.z)<7.5+this.player.stats.hitRadius):null;if(t&&(!e||this.player.hunger<=this.player.thirst||this.player.thirst>=95)){let e=Math.min(t.meat,32);t.meat-=e,this.player.hunger=Math.min(100,this.player.hunger+e);let n=t.decayStage===`rotting`||t.decayStage===`skeletal`;if(!n){let e=this.mutVal(`hematophage`);e>0&&(this.player.hp=Math.min(this.player.stats.maxHp,this.player.hp+this.player.stats.maxHp*e))}return this.player.dietBalance=Math.min(100,this.player.dietBalance+14),this.player.grazeTimer=.95,this.audio.playEatOrDrink(!1),n?this._applySickness(`rotten meat`):this.mutVal(`hematophage`)>0?this._toast(`Hematophage: fresh meat restored `+Math.round(this.mutVal(`hematophage`)*100)+`% health`):this._toast(`Fed on ${t.speciesName} carcass (+${Math.round(e)} Hunger)`),t.meat<=1&&this._removeCarcass(t),this._emitHud(),!0}if(this.player.species.canFish&&e&&this.player.hunger<this.player.thirst)return this.player.hunger=Math.min(100,this.player.hunger+26),this.player.dietBalance=Math.min(100,this.player.dietBalance+14),this.player.grazeTimer=.9,this._spawnWaterSplash(this.player.x,this.player.z,this.player.stats.visualScale),this.audio.playEatOrDrink(!1),this._toast(`Caught & ate fresh fish (+26 Hunger)`),this._emitHud(),!0;if(e&&this.player.thirst<98)return this.player.thirst=Math.min(100,this.player.thirst+28),this.player.grazeTimer=.9,this.audio.playEatOrDrink(!0),this._toast(`Drank fresh water (+28 Thirst)`),this._emitHud(),!0;{let e=this.world.floraPatches.find(e=>e.food>5&&Math.hypot(e.x-this.player.x,e.z-this.player.z)<7.5+this.player.stats.hitRadius);if(e){let t=Math.min(e.food,28);return e.food-=t,this.player.hunger=Math.min(100,this.player.hunger+t),this.player.dietBalance=Math.min(100,this.player.dietBalance+16),this.player.grazeTimer=.95,this.audio.playEatOrDrink(!1),e.toxic?this._applySickness(`toxic plants`):this._toast(`Grazed lush flora (+${Math.round(t)} Hunger)`),this._emitHud(),!0}let t=E2(this.player.x,this.player.z);if(t===`plains`||t===`jungle`||t===`river`||t===`swamp`)return this.player.hunger=Math.min(100,this.player.hunger+14),this.player.grazeTimer=.85,this.audio.playEatOrDrink(!1),this._toast(`Grazed wild ferns (+14 Hunger)`),this._emitHud(),!0}return this._toast(this.player.species.diet===`carnivore`?`No carcass or water within reach. Use Scent!`:`Move near water or flora bushes to eat/drink.`),!1}toggleDragCarcass(){if(!this.player||this.player.species.diet!==`carnivore`)return!1;if(this.player.draggingCarcassId)return this.player.draggingCarcassId=null,this._toast(`Dropped carcass.`),!0;let e=this.carcasses.find(e=>e.meat>0&&Math.hypot(e.x-this.player.x,e.z-this.player.z)<6+this.player.stats.hitRadius);return e?(this.player.draggingCarcassId=e.id,this._toast(`Dragging ${e.speciesName} carcass — bring it to your pack for Standing!`),!0):!1}toggleRest(){return!this.player||this.mode!==`playing`?!1:(this.player.resting=!this.player.resting,this.player.resting?(this.saveCurrentLife(),this._toast(`Resting — healing wounds & stopping bleed.`)):this._toast(`Standing up.`),this._emitHud(),this.player.resting)}toggleScent(){return!this.player||this.mode!==`playing`?!1:(this.audio.unlock(),this.scentActive=!this.scentActive,this.scentActive?(this.scentTimer=18,this.audio.playScentPulse(),this._rebuildScentSprites(),this._toast(`Scent Mode active — tracking water, food, herd & predators.`)):this._clearScentSprites(),this._emitHud(),this.scentActive)}triggerCall(e){if(!this.player||this.mode!==`playing`)return!1;if(this.audio.unlock(),this.herd.activeChallenge&&(e===`THREATEN`||e===`BROADCAST`))return this.performChallengeClash(19);this.player.callTimer=.85,this.audio.playCall(e,this.player.species,this.player.stats.sizeMult,this.player.isAlpha,0);let t=this.player.y+this.player.species.baseHeight*this.player.stats.visualScale*.78,n=this.player.isAlpha?`#fde68a`:`#e2e8f0`;this._spawnBreathPuff(this.player.x+Math.sin(this.player.yaw)*1.8*this.player.stats.visualScale,t,this.player.z+Math.cos(this.player.yaw)*1.8*this.player.stats.visualScale,n,this.player.isAlpha);let r=!1;for(let t of this.aiDinos)if(!(Math.hypot(t.x-this.player.x,t.z-this.player.z)>240)){if(t.isPlayerHerd)e===`FRIENDLY`?(t.bond=Math.min(100,t.bond+6),t.callTimer=.5,r=!0):e===`HELP`?(t.state=`FOLLOW_ALPHA`,t.goalX=this.player.x,t.goalZ=this.player.z,t.callTimer=.6,r=!0):e===`BROADCAST`&&(t.callTimer=.5,r=!0);else if(e===`THREATEN`&&t.stats.weightKg<this.player.stats.weightKg*1.15){t.state=`FLEE`,t.stateTimer=8;let e=Math.atan2(t.z-this.player.z,t.x-this.player.x);t.goalX=t.x+Math.cos(e)*65,t.goalZ=t.z+Math.sin(e)*65}else e===`HELP`&&t.species.diet===`carnivore`&&t.stats.weightKg>this.player.stats.weightKg*.8&&(t.state=`HUNT`,t.targetId=`player`)}let i=this.mutVal(`alpha_bellow`);if(i>0){this.player.rallyTimer=8+i*20,this.player.rallyBoost=i;for(let e of this.aiDinos)e.isPlayerHerd&&e.hp>0&&Math.hypot(e.x-this.player.x,e.z-this.player.z)<40&&(e.callTimer=.6,e.rallyTimer=this.player.rallyTimer,e.rallyBoost=i);this._toast(`Alpha Bellow rallies the herd!`)}let a=this.mutVal(`primal_roar`);if(a>0){let e=45*(1+a),t=0;for(let n of this.aiDinos)if(!(n.isPlayerHerd||n.hp<=0)&&Math.hypot(n.x-this.player.x,n.z-this.player.z)<e&&n.stats.weightKg<this.player.stats.weightKg*.95){n.state=`FLEE`,n.stateTimer=10,n.primalFearTimer=10;let e=Math.atan2(n.z-this.player.z,n.x-this.player.x);n.goalX=n.x+Math.cos(e)*80,n.goalZ=n.z+Math.sin(e)*80,t++}t&&this._toast(`Primal Roar sent `+t+` dinosaur`+(t>1?`s`:``)+` fleeing!`)}return r&&!this.herd.isPlayerAlpha&&(e===`FRIENDLY`||e===`BROADCAST`)&&this._adjustStanding(4,`Herd call`),this._toast(`${e.charAt(0)+e.slice(1).toLowerCase()} Call${this.player.isAlpha?` (Alpha Resonance)`:``}`),!0}buildNest(){if(!this.player||this.mode!==`playing`)return!1;if(this.player.growth<.8)return this._toast(`Reach Adult stage to build a nest and lay eggs.`),!1;if(this.aiDinos.filter(e=>e.isPlayerHerd&&e.hp>0).length>=6)return this._toast(`Your pack/herd is already at full strength (6 members).`),!1;let e=this.player.x+Math.sin(this.player.yaw)*3.5,t=this.player.z+Math.cos(this.player.yaw)*3.5,n=w2(e,t),r=new J;r.position.set(e,n,t);let i=new rl(new op(1.6,.45,7,14),new gp({color:`#5c462b`,roughness:.95}));i.rotation.x=Math.PI/2,i.position.y=.25,r.add(i);let a=new gp({color:`#efe6cf`,roughness:.65});for(let e=0;e<3;e++){let t=e/3*Math.PI*2,n=new rl(new ap(.32,10,8),a);n.scale.set(.85,1.22,.85),n.position.set(Math.cos(t)*.55,.35,Math.sin(t)*.55),r.add(n)}return this.scene.add(r),this.nests.push({id:this._nextId(`nest`),x:e,y:n,z:t,hatchTimer:20,mesh:r}),this._toast(`Nest built & eggs laid! A new hatchling will join your herd soon.`),!0}_dealMeleeHit(e,t,n,r=1,i=!1){let a=e.stats.attackReach*r,o=Math.sin(e.yaw),s=Math.cos(e.yaw),c=null,l=1/0;for(let t of this.aiDinos){if(t.hp<=0||t.isPlayerHerd)continue;let n=t.x-e.x,r=t.z-e.z,i=Math.hypot(n,r);i>a+t.stats.hitRadius||(n*o+r*s)/Math.max(.01,i)<-.15&&e.species.id!==`stegosaurus`||i<l&&(l=i,c=t)}return c&&this._damageAi(c,t,n,i,e),c}_damageAi(e,t,n,r,i){if(i===this.player&&this.player&&t>0&&this._specialKindActive){let e=this._mutationAttackMods(this.player,this._specialKindActive);t*=e.dmg,n*=e.bleed}if(e.hp-=t,i===this.player&&t>0&&this._specialKindActive&&e.hp>0&&this._applyMutationOnHit(e,this._specialKindActive),e.bleeding=Math.min(100,e.bleeding+n),r&&(e.brokenLeg=Math.max(e.brokenLeg,10)),e.hp>0)e.stats.weightKg>=(i?.stats?.weightKg||100)*.45?(e.state=`FIGHT`,e.targetId=i===this.player?`player`:i?.id||null):e.state=`FLEE`,e.stateTimer=10;else{this._spawnCarcass(e),this.scene.remove(e.rig.root);let t=e.isPlayerHerd&&e.isAlpha;this.aiDinos=this.aiDinos.filter(t=>t.id!==e.id),i===this.player&&(this.player.kills+=1,this._adjustStanding(12,`Defeated ${e.species.name}`),this._toast(`${e.species.name} slain! Carcass ready.`)),t&&this._handleAlphaDeathSuccession()}}_spawnCarcass(e){let t=new J;t.position.set(e.x,w2(e.x,e.z),e.z);let n=Math.max(.48,e.stats.visualScale),r=new gp({color:`#7f2922`,roughness:.78}),i=new gp({color:`#e6dcc5`,roughness:.56}),a=[],o=[{pos:[0,.42*n,0],scale:[1.25,.55,1.75],r:1.05*n},{pos:[.45*n,.34*n,.65*n],scale:[.85,.48,.95],r:.62*n},{pos:[-.42*n,.32*n,-.62*n],scale:[.82,.46,.98],r:.64*n},{pos:[0,.28*n,1.25*n],scale:[.55,.42,.85],r:.48*n}];for(let e of o){let n=new rl(new ap(e.r,10,8),r);n.scale.set(e.scale[0],e.scale[1],e.scale[2]),n.position.set(e.pos[0],e.pos[1],e.pos[2]),n.castShadow=!0,n.receiveShadow=!0,t.add(n),a.push({mesh:n,baseScale:e.scale})}let s=new rl(new Su(.1*n,.12*n,2.5*n,6),i);s.rotation.x=Math.PI/2,s.position.set(0,.36*n,0),t.add(s);for(let e=-2;e<=2;e++){let r=new rl(new op((.68-Math.abs(e)*.08)*n,.075*n,6,10,Math.PI),i);r.position.set(0,.32*n,e*.42*n),t.add(r)}let c=new rl(new ap(.32*n,8,6),i);c.scale.set(.85,.72,1.35),c.position.set(0,.26*n,1.48*n),t.add(c);let l=wy(`#1a1712`,`#52492e`,32),u=[];for(let e=0;e<6;e++){let r=new dc(new ws({map:l,transparent:!0,opacity:0,depthWrite:!1}));r.scale.set(.24*n,.24*n,1),t.add(r),u.push({sprite:r,phase:e*1.15,radius:(.65+e%3*.38)*n,height:(.95+e%2*.45)*n})}this.scene.add(t);let d=Math.round(55+e.stats.weightKg*.025);this.carcasses.push({id:this._nextId(`carcass`),speciesName:e.species.name,x:e.x,y:t.position.y,z:e.z,meat:d,maxMeat:d,rotTimer:220,maxRotTimer:220,decayStage:`fresh`,meatMat:r,fleshMeshes:a,flies:u,mesh:t})}_updateCarcassVisual(e,t){let n=Math.max(0,e.meat/Math.max(1,e.maxMeat||60)),r=Math.max(0,e.rotTimer/Math.max(1,e.maxRotTimer||220)),i=Math.min(n,r);if(e.decayStage=i>.68?`fresh`:i>.34?`eaten`:i>.08?`rotting`:`skeletal`,e.meatMat){let t=new Y(`#7f2922`),n=new Y(`#4f3f30`);e.meatMat.color.copy(t).lerp(n,1-i)}if(e.fleshMeshes){let t=i>.05,n=Math.max(.05,i**.72);for(let r=0;r<e.fleshMeshes.length;r++){let a=e.fleshMeshes[r];a.mesh.visible=t&&(r===0||i>.16*r),a.mesh.scale.set(a.baseScale[0]*n,a.baseScale[1]*n,a.baseScale[2]*n)}}if(e.flies){let n=e.decayStage===`fresh`?0:e.decayStage===`eaten`?.52:.84;for(let r of e.flies)r.phase+=t*4.8,r.sprite.position.set(Math.cos(r.phase)*r.radius,r.height+Math.sin(r.phase*2.1)*.22,Math.sin(r.phase*1.15)*r.radius),r.sprite.material.opacity=n}}_removeCarcass(e){this.scene.remove(e.mesh),this.player?.draggingCarcassId===e.id&&(this.player.draggingCarcassId=null),this.carcasses=this.carcasses.filter(t=>t.id!==e.id)}_spawnBreathPuff(e,t,n,r,i=!1){let a=i?3:2;for(let o=0;o<a;o++){let a=new dc(new ws({map:wy(r,`#8c7a5b`,128),transparent:!0,opacity:i?.48:.36,blending:1,depthWrite:!1})),o=i?1.8:1.1;a.scale.set(o,o,1),a.position.set(e+(Math.random()-.5)*1.2,t+Math.random()*.6,n+(Math.random()-.5)*1.2),this.scene.add(a),this.particles.push({sprite:a,vx:(Math.random()-.5)*2.4,vy:1.2+Math.random()*1.4,vz:(Math.random()-.5)*2.4,life:i?1.15:.7,maxLife:i?1.15:.7,grow:i?3.5:2})}}_getSurfaceAt(e,t){if(T2(e,t)>.08)return`water`;let n=E2(e,t),r=w2(e,t);return n===`swamp`||(n===`river`||n===`lake`)&&r<1.45?`mud`:n===`beach`?`sand`:n===`mountains`||r>22?`rock`:`grass`}_spawnDustPuff(e,t,n,r=`grass`,i=1){let a=new dc(new ws({map:wy(r===`sand`?`#e0cca0`:r===`mud`?`#6b5742`:`#b8a582`,r===`sand`?`#b89f6e`:`#78664e`,64),transparent:!0,opacity:.44,depthWrite:!1})),o=Math.max(.55,.95*i);a.scale.set(o,o,1),a.position.set(e+(Math.random()-.5)*.4,t+.2,n+(Math.random()-.5)*.4),this.scene.add(a),this.particles.push({sprite:a,vx:(Math.random()-.5)*1.4,vy:.75+Math.random()*.85,vz:(Math.random()-.5)*1.4,life:.65,maxLife:.65,grow:1.8*i})}_spawnWaterSplash(e,t,n=1){for(let r=0;r<3;r++){let r=new dc(new ws({map:wy(`#eefcff`,`#8ed9eb`,64),transparent:!0,opacity:.62,depthWrite:!1})),i=Math.max(.45,.78*n);r.scale.set(i,i,1),r.position.set(e+(Math.random()-.5)*.8,.25,t+(Math.random()-.5)*.8),this.scene.add(r),this.particles.push({sprite:r,vx:(Math.random()-.5)*3,vy:1.6+Math.random()*1.6,vz:(Math.random()-.5)*3,life:.52,maxLife:.52,grow:1.6*n})}this._spawnWaterRipple(e,t,n)}_spawnWaterRipple(e,t,n=1){let r=new vc({map:t2(),transparent:!0,opacity:.66,depthWrite:!1}),i=Math.max(1.1,1.85*n),a=new rl(new rp(i,i),r);if(a.rotation.x=-Math.PI/2,a.position.set(e,.06,t),this.scene.add(a),this.ripples.push({mesh:a,life:1.35,maxLife:1.35}),this.ripples.length>28){let e=this.ripples.shift();this.scene.remove(e.mesh)}}_spawnFootprint(e,t,n,r,i=!1,a=`grass`){let o=w2(e,t);if(o<.08||a===`rock`)return;let s=Math.max(.48,1.02*r),c=a===`mud`?.72:a===`sand`?.62:.46,l=new rl(new rp(s,s*1.2),new vc({map:i?function(){if(py)return py;let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`);t.fillStyle=`rgba(20, 14, 8, 0.56)`,t.beginPath(),t.ellipse(64,70,28,24,0,0,Math.PI*2),t.fill();for(let[e,n]of[[42,42],[64,34],[86,42]])t.fillStyle=`rgba(14, 9, 5, 0.65)`,t.beginPath(),t.ellipse(e,n,10,12,0,0,Math.PI*2),t.fill();let n=new hu(e);return n.needsUpdate=!0,py=n,n}():function(){if(fy)return fy;let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`);t.fillStyle=`rgba(22, 16, 10, 0.24)`,t.beginPath(),t.ellipse(64,78,22,24,0,0,Math.PI*2),t.fill(),t.fillStyle=`rgba(18, 12, 7, 0.68)`,t.beginPath(),t.ellipse(64,80,15,18,0,0,Math.PI*2),t.fill();for(let e of[{x:64,y:40,rx:8.5,ry:25,rot:0,cx:64,cy:13},{x:37,y:50,rx:7.5,ry:21,rot:-.46,cx:24,cy:28},{x:91,y:50,rx:7.5,ry:21,rot:.46,cx:104,cy:28}])t.save(),t.translate(e.x,e.y),t.rotate(e.rot),t.fillStyle=`rgba(18, 12, 7, 0.66)`,t.beginPath(),t.ellipse(0,0,e.rx,e.ry,0,0,Math.PI*2),t.fill(),t.restore(),t.fillStyle=`rgba(10, 6, 3, 0.72)`,t.beginPath(),t.arc(e.cx,e.cy,3.2,0,Math.PI*2),t.fill();let n=new hu(e);return n.needsUpdate=!0,fy=n,n}(),transparent:!0,opacity:c,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.rotation.z=-n,l.position.set(e,o+.07,t),this.scene.add(l),this.footprints.push({mesh:l,life:24,maxLife:24,baseOp:c});let u=this.graphicsPreset?.maxFootprints||56;for(;this.footprints.length>u;){let e=this.footprints.shift();this.scene.remove(e.mesh)}}_clearScentSprites(){for(let e of this.scentSprites)this.scentGroup.remove(e.sprite);this.scentSprites=[]}_rebuildScentSprites(){if(this._clearScentSprites(),!this.player)return;let e=(e,t,n,r,i,a=4.5)=>{let o=new dc(new ws({map:wy(r,i,128),transparent:!0,opacity:.88,blending:2,depthWrite:!1}));o.position.set(e,t,n),o.scale.set(a,a,1),this.scentGroup.add(o),this.scentSprites.push({sprite:o,baseY:t,phase:Math.random()*Math.PI*2})},t=this.mutVal(`keen_nose`);if(t>0){let n=[];for(let e of this.carcasses)n.push({x:e.x,z:e.z,inner:`#fef3c7`,outer:`#f59e0b`});for(let e of this.aiDinos)e.hp<=0||e.isPlayerHerd||(e.species.diet===`carnivore`&&e.stats.weightKg>=this.player.stats.weightKg*.6||e.bleeding>0)&&n.push({x:e.x,z:e.z,inner:`#fee2e2`,outer:`#ef4444`});let r=120*(1+t);n.sort((e,t)=>Math.hypot(e.x-this.player.x,e.z-this.player.z)-Math.hypot(t.x-this.player.x,t.z-this.player.z));for(let i of n.slice(0,4)){let n=Math.hypot(i.x-this.player.x,i.z-this.player.z);if(n>r||n<6)continue;let a=Math.min(7,Math.max(2,Math.floor(n/9)));for(let n=1;n<=a;n++){let r=n/(a+1),o=this.player.x+(i.x-this.player.x)*r,s=this.player.z+(i.z-this.player.z)*r;e(o,w2(o,s)+1.1,s,i.inner,i.outer,1.6+t*.8)}}}e(0,3.8,0,`#e0f7ff`,`#38bdf8`,11);let n=[...this.world.floraPatches].filter(e=>e.food>15).sort((e,t)=>Math.hypot(e.x-this.player.x,e.z-this.player.z)-Math.hypot(t.x-this.player.x,t.z-this.player.z)).slice(0,Math.round(8*(1+this.mutVal(`keen_nose`))));for(let t of n)e(t.x,t.y+2.4,t.z,`#dcfce7`,`#22c55e`,5.2);for(let t of this.carcasses)e(t.x,t.y+2.6,t.z,`#fef3c7`,`#f59e0b`,6.5);for(let t of this.aiDinos)Math.hypot(t.x-this.player.x,t.z-this.player.z)>190*(1+this.mutVal(`keen_nose`))||(t.isPlayerHerd?e(t.x,t.y+3.2*t.stats.visualScale,t.z,`#fef9c3`,`#eab308`,t.isAlpha?7.2:4.8):t.species.diet===`carnivore`?e(t.x,t.y+3*t.stats.visualScale,t.z,`#fee2e2`,`#ef4444`,6):this.player.species.diet===`carnivore`&&e(t.x,t.y+2.6*t.stats.visualScale,t.z,`#ffedd5`,`#fb923c`,5))}_startLoop(){let e=t=>{this.rafId=requestAnimationFrame(e);let n=Math.min(.05,Math.max(.001,(t-this.lastFrame)/1e3));this.lastFrame=t,this.paused||this._update(n),this.renderer.render(this.scene,this.camera)};this.rafId=requestAnimationFrame(e)}_update(e){let t=this.timeOfDay;if(this.timeOfDay=(this.timeOfDay+24/840*e)%24,this.mode===`playing`&&(this.daysSurvived+=e/840,t>23&&this.timeOfDay<1&&this._adjustStanding(6,`Survived another day`)),this.weatherTimer-=e,this.weatherTimer<=0){this.weather=C4[Math.floor(Math.random()*C4.length)],this.weatherTimer=75+Math.random()*85;let e=this.weather===`storm`?1:this.weather===`rain`?.65:0;this.audio.setWeatherIntensity(e)}if(this.weather===`storm`&&(this.lightningTimer-=e,this.lightningTimer<=0&&(this.lightningTimer=10+Math.random()*14,this.audio.playThunder())),this.mode===`menu`){this.menuAngle+=e*.14;let t=Math.cos(this.menuAngle)*78+95,n=Math.sin(this.menuAngle)*78+55,r=Math.max(12,w2(t,n)+12);this.camera.position.set(t,r,n),this.camera.lookAt(55,5,25),this.world.updateAtmosphere(this.timeOfDay,this.weather,this.camera.position,e,this.preset.fogDensity),this._updateAiDinos(e)}else if(this.mode===`playing`&&this.player){this._pollGamepad(e),this._updatePlayer(e),this._updateHerdAndChallenge(e),this._updateAiDinos(e),this._resolveDinoCollisions(),this._updateWorldObjects(e),this._updateCamera(e),this.world.updateAtmosphere(this.timeOfDay,this.weather,this.player,e,this.preset.fogDensity),this.ambientLife&&this.ambientLife.update(e,this.player,this.timeOfDay,this.weather);let t=E2(this.player.x,this.player.z),n=this.weather===`storm`?1:this.weather===`rain`?.65:0;this.audio.setWeatherIntensity(n,t),this.audio.updateAmbience(e,{timeOfDay:this.timeOfDay,weather:this.weather,biome:t}),this.saveTimer+=e,this.saveTimer>=8&&(this.saveTimer=0,this.saveCurrentLife()),this.hudTimer+=e,this.hudTimer>=.14&&(this.hudTimer=0,this._emitHud())}}_pollGamepad(e){let t=navigator.getGamepads?navigator.getGamepads():[],n=t&&t[0];if(!n)return;let r=e=>Math.abs(e)>.16?e:0,i=r(n.axes[0]||0),a=r(n.axes[1]||0),o=r(n.axes[2]||0),s=r(n.axes[3]||0);if((i||a)&&(this.input.moveX=i,this.input.moveY=-a,this.input.sprint=!!(n.buttons[10]?.pressed||n.buttons[7]?.pressed)),o||s){let t=this.saveState.options,n=(t.invertX?-1:1)*(t.camSens||1),r=(t.invertY?-1:1)*(t.camSens||1);this.camYaw-=o*2.4*n*e,this.camPitch=Math.max(-.15,Math.min(1.05,this.camPitch+s*1.8*r*e))}n.buttons[0]?.pressed&&this.triggerAttack(),n.buttons[1]?.pressed&&this.triggerSpecial(),n.buttons[2]?.pressed&&this.triggerEatOrDrink(),n.buttons[3]?.pressed&&this.toggleScent()}_updatePlayer(e){let t=this.player,n=this.saveState.options;t.attackCd=Math.max(0,t.attackCd-e),t.specialCd=Math.max(0,t.specialCd-e),t.attackTimer=Math.max(0,t.attackTimer-e),t.tailSwipeTimer=Math.max(0,t.tailSwipeTimer-e),t.callTimer=Math.max(0,t.callTimer-e),t.grazeTimer=Math.max(0,t.grazeTimer-e),t.brokenLeg=Math.max(0,t.brokenLeg-e),t.flapTimer=Math.max(0,(t.flapTimer||0)-e),t.tuckTimer=Math.max(0,(t.tuckTimer||0)-e),t.stompTimer=Math.max(0,(t.stompTimer||0)-e),this.camShake=Math.max(0,(this.camShake||0)-e*2.2);let r=this.input.moveX,i=this.input.moveY;if((this.input.keys.has(`KeyW`)||this.input.keys.has(`ArrowUp`))&&(i+=1),(this.input.keys.has(`KeyS`)||this.input.keys.has(`ArrowDown`))&&--i,(this.input.keys.has(`KeyD`)||this.input.keys.has(`ArrowRight`))&&(r+=1),(this.input.keys.has(`KeyA`)||this.input.keys.has(`ArrowLeft`))&&--r,n.swapXY){let e=r;r=i,i=e}n.invertX&&(r=-r),n.invertY&&(i=-i);let o=Math.min(1,Math.hypot(r,i)),c=(this.input.sprint||this.input.keys.has(`ShiftLeft`)||this.input.keys.has(`ShiftRight`)||o>.86)&&t.stamina>5&&t.brokenLeg<=0;o>.08&&t.resting&&(t.resting=!1),o>.08&&t.burrowed&&(t.burrowed=!1);let l=-Math.sin(this.camYaw),u=-Math.cos(this.camYaw),d=Math.cos(this.camYaw),p=-Math.sin(this.camYaw),m=l*i+d*r,h=u*i+p*r,g=Math.hypot(m,h);if(g>.01&&(m/=g,h/=g),t.constrictTimer>0&&t.constrictTargetId){let n=this.aiDinos.find(e=>e.id===t.constrictTargetId&&e.hp>0);n?(t.constrictTimer=Math.max(0,t.constrictTimer-e),n.speed=0,n.goalX=n.x,n.goalZ=n.z,t.x+=(n.x-t.x)*Math.min(1,e*8),t.z+=(n.z-t.z)*Math.min(1,e*8),this._damageAi(n,t.stats.biteDamage*.42*e,0,!1,t),(n.hp<=0||t.constrictTimer<=0)&&(t.constrictTargetId=null)):(t.constrictTimer=0,t.constrictTargetId=null)}let _=T2(t.x,t.z),v=!!t.species.isSwimmer,y=!!t.species.canSubmerge,b=p2(t.rig),x=0-Math.max(.35*t.stats.visualScale,b-t.rig.root.position.y)+.2*Math.max(.6,t.stats.visualScale),S=!t.flying&&!y&&w2(t.x,t.z)<x-.1,C=S||v&&_>.35;t.swimming=C&&!t.flying,t.wading=!t.flying&&!t.swimming&&!y&&_>.25,t.submerged=!!(y&&_>.55&&!t.flying);let w=S&&!v;if(t.flying&&t.species.canFly){let r=(c?t.stats.flySpeed:t.stats.glideSpeed)*(.55+.45*Math.max(.4,o))*(n.moveSens||1),i=g>.01?m:Math.sin(t.yaw),a=g>.01?h:Math.cos(t.yaw);t.vx+=(i*r-t.vx)*Math.min(1,e*4.5),t.vz+=(a*r-t.vz)*Math.min(1,e*4.5),t.x=Math.max(-720,Math.min(720,t.x+t.vx*e)),t.z=Math.max(-720,Math.min(720,t.z+t.vz*e));let s=w2(t.x,t.z),l=E2(t.x,t.z),u=(s>14||l===`mountains`||l===`beach`)&&t.y-s<42;if(t.inThermal=u,t.vy-=(u?-3.4:2.6)*e,t.vy=Math.max(-14,Math.min(16,t.vy)),t.y+=t.vy*e,t.y=Math.min(s+68,t.y),t.altitude=Math.max(0,t.y-Math.max(0,s)),t.flightPitch=Math.max(-.4,Math.min(.4,-t.vy*.032)),t.y<=s+.55&&t.vy<=0&&s>-.1){let e=Math.max(0,-t.vy);t.y=s,t.vy=0,t.flying=!1,t.altitude=0,t.inThermal=!1;let n=this.mutVal(`featherweight`),r=!1;if(n>0&&e>6){let i=(e-6)*.65*(t.stats.maxHp/100)*(1+n*3);if(this._damagePlayer(i),r=!0,t.hp<=0){this._handlePlayerDeath(`Died from a hard landing`);return}this._toast(`Hard landing! -`+Math.round(i)+` HP`)}t.flightPitch=0,t.flightBank=0,this._spawnDustPuff(t.x,t.y,t.z,`sand`,t.stats.visualScale),r||this._toast(`Landed cleanly.`)}else t.y<1.2&&(t.y=1.2,t.vy=Math.max(0,t.vy));if(t.inWater=!1,t.speed=Math.hypot(t.vx,t.vz),t.speed>.35){let n=Math.atan2(t.vx,t.vz)-t.yaw;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;t.flightBank=Math.max(-.55,Math.min(.55,-n*.85)),t.yaw+=n*Math.min(1,e*4.2)}}else{let r=t.swimming&&v?t.stats.swimSpeed*(c?1:.78):c?t.stats.runSpeed:t.stats.walkSpeed,i=t.brokenLeg>0?.52:1,a=t.draggingCarcassId?.72:1,s=t.tuckTimer>0?.25:1,l=!v&&C?.55:1,u=this._mutationMoveMult(t,this._getSurfaceAt(t.x,t.z),c),d=t.resting||t.burrowed||t.constrictTimer>0?0:r*o*i*a*s*l*u*(n.moveSens||1);t.vx+=(m*d-t.vx)*Math.min(1,e*8),t.vz+=(h*d-t.vz)*Math.min(1,e*8);let f=Math.max(-720,Math.min(720,t.x+t.vx*e)),p=Math.max(-720,Math.min(720,t.z+t.vz*e)),g=w2(t.x,t.z),_=w2(f,p),b=Math.max(.01,Math.hypot(f-t.x,p-t.z));t.species.maxSlope&&(_-g)/b>t.species.maxSlope?(t.vx*=.25,t.vz*=.25):(t.x=f,t.z=p);let S=w2(t.x,t.z),T=Math.max(0,0-S),E=!y&&S<x-.1;if(w=E&&!v,t.swimming=E||v&&T>.35,t.wading=!t.swimming&&!y&&T>.25,t.submerged=!!(y&&T>.55),t.inWater=T>.1,w&&t.stamina<=.5?t.sinkDepth=Math.min(.95*t.stats.visualScale+.45,(t.sinkDepth||0)+e*.78):t.diving||(t.sinkDepth=Math.max(0,(t.sinkDepth||0)-e*1.4)),t.y=t.submerged?Math.max(S+.1,-.85):t.diving&&T>.45?Math.max(S,x-(.75*t.stats.visualScale+.45)):t.swimming&&v?Math.max(S,x):E?Math.max(S,x-(t.sinkDepth||0)):S,t.altitude=0,t.inThermal=!1,t.speed=Math.hypot(t.vx,t.vz),t.speed>.35){let n=Math.atan2(t.vx,t.vz)-t.yaw;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;let r=9*(t.species.turnRateMult?c?t.species.turnRateMult:.78:1);t.yaw+=n*Math.min(1,e*r)}}let T=this._getSurfaceAt(t.x,t.z);t.stepDist+=t.speed*e;let E=2.5*Math.max(.45,t.stats.visualScale);if(t.stepDist>=E&&!t.resting&&!t.flying&&!t.species.isSnake){t.species.isSauropod&&(this.camShake=Math.max(this.camShake,.24*Math.min(1.5,t.stats.sizeMult))),t.stepDist=0,t.stepSide=(t.stepSide||1)*-1;let e=t.stepSide*.36*t.stats.visualScale,n=t.x+Math.cos(t.yaw)*e,r=t.z-Math.sin(t.yaw)*e;this.audio.playFootstep(t.stats.sizeMult,T,c,1-Math.min(.75,this.mutVal(`silent_stalker`))),T===`water`?this._spawnWaterSplash(n,r,t.stats.visualScale):(this._spawnFootprint(n,r,t.yaw,t.stats.visualScale,t.species.diet===`herbivore`,T),(c||t.speed>t.species.walkSpeed*1.1)&&this._spawnDustPuff(n,t.y,r,T,t.stats.visualScale))}let D=this.weather===`rain`||this.weather===`storm`;if(t.wetness=t.inWater||_>.12?Math.min(1,(t.wetness||0)+e*.95):D?Math.min(.88,(t.wetness||0)+e*.18):Math.max(0,(t.wetness||0)-e*.05),h2(t.rig,t.wetness||0,this.graphicsPreset.wetSheen),t.draggingCarcassId){let e=this.carcasses.find(e=>e.id===t.draggingCarcassId);if(e){e.x=t.x+Math.sin(t.yaw)*(2.5*t.stats.visualScale),e.z=t.z+Math.cos(t.yaw)*(2.5*t.stats.visualScale),e.y=w2(e.x,e.z),e.mesh.position.set(e.x,e.y,e.z);let n=this._getAlphaAi();n&&!this.herd.isPlayerAlpha&&Math.hypot(e.x-n.x,e.z-n.z)<12&&(this.player.draggingCarcassId=null,this._adjustStanding(12,`Brought kill to pack`))}else t.draggingCarcassId=null}let O=t.stats.needDrainFactor,k=1-Math.min(.6,this.mutVal(`efficient_digestion`));if(t.hunger=Math.max(0,t.hunger-e*.24*O*(c?1.4:1)*k),t.thirst=Math.max(0,t.thirst-e*.3*O*(c?1.5:1)*k),t.dietBalance=Math.max(0,t.dietBalance-e*.08),c&&t.speed>1)t.stamina=Math.max(0,t.stamina-e*14*(1-Math.min(.6,this.mutVal(`enlarged_thighs`))));else if(w){let n=this.mutVal(`iron_lungs`),r=t.speed>.6?6.2:3.6;t.stamina=n>0&&t.speed<=.6?Math.min(t.stats.maxStamina,t.stamina+e*9*n*1.2):Math.max(0,t.stamina-e*r/(1+n*1.2))}else{let n=t.resting?22:t.burrowed?18:9;(t.swimming||t.submerged)&&(n*=1+this.mutVal(`iron_lungs`)*1.2),t.stamina=Math.min(t.stats.maxStamina,t.stamina+e*n)}if(t.bleeding>0){let n=t.resting?.15:c?1.6:.85;t.hp-=e*(t.bleeding*.08)*n;let r=1+Math.min(.6,this.mutVal(`thick_hide`)*2.2)+Math.min(.7,this.mutVal(`titan_hide`)*2);if(t.bleeding=Math.max(0,t.bleeding-e*(t.resting?4.8:1.1)*r),t.hp<=0){this._handlePlayerDeath(`Bled out from wounds`);return}}if(t.hunger<=0||t.thirst<=0){if(t.hp-=e*6.5,t.hp<=0){this._handlePlayerDeath(t.thirst<=0?`Died of dehydration`:`Starved to death`);return}}else if(t.resting){let n=t.hunger<=55||t.thirst<=55,r=this.mutVal(`cold_blooded`),i=n?1+r:1;t.hp=Math.min(t.stats.maxHp,t.hp+e*(t.stats.maxHp*.045)*i),t.rest=Math.min(100,t.rest+e*6.5)}else t.rest=Math.max(0,t.rest-e*.12),t.hunger>55&&t.thirst>55&&t.bleeding<=0&&(t.hp=Math.min(t.stats.maxHp,t.hp+e*(t.stats.maxHp*.008)));let j=t.hunger>50&&t.thirst>50?t.dietBalance>60?f.optimalDietBonus:1:f.starvingPenalty,M=A(t.growth),N=e/(t.species.adultMinutes*60)*f.globalRateMult*j*M;t.growth+=N;let P=t.stats.maxHp;this._refreshPlayerStats(),t.stats.maxHp>P&&(t.hp+=t.stats.maxHp-P),t.rig.root.position.set(t.x,t.y,t.z),t.rig.root.rotation.y=t.yaw,t.rig.root.scale.setScalar(t.stats.visualScale);let F=a(t.growth,t.species);if(F.id!==t.lastStageId&&(t.lastStageId=F.id,this._toast(`Growth Milestone: ${F.label} (${F.sizeMult.toFixed(2)}x • ${s(t.stats.weightKg)})!`),this._adjustStanding(12,`Reached ${F.label}`),this.saveCurrentLife()),g2(t.rig,{speed:t.speed,maxSpeed:t.stats.runSpeed,resting:t.resting,brokenLeg:t.brokenLeg,attackTimer:t.attackTimer,tailSwipeTimer:t.tailSwipeTimer,callTimer:t.callTimer,grazeTimer:t.grazeTimer,flying:t.flying,flapTimer:t.flapTimer,flightPitch:t.flightPitch,flightBank:t.flightBank,swimming:t.swimming,wading:t.wading,headSubmerged:t.headSubmerged,constricting:t.constrictTimer>0,tucked:t.tuckTimer>0,stompTimer:t.stompTimer,challengeDisplay:!!this.herd.activeChallenge},e),this._updateMutations(e),this.player&&this.mode===`playing`){if(t.headWorldY=p2(t.rig),t.headSubmerged=!t.flying&&!y&&t.headWorldY<-.04,t.headSubmerged){let n=(v?3.5:14)/(1+this.mutVal(`iron_lungs`));t.oxygen=Math.max(0,(t.oxygen??100)-e*n),t.drowning=t.oxygen<=.1,t.drowning&&(t.hp-=e*16,t.hp<=0)&&this._handlePlayerDeath(`Drowned underwater`)}else t.drowning=!1,t.oxygen=Math.min(100,(t.oxygen??100)+e*28)}}_updateHerdAndChallenge(e){if(!this.player)return;this.herd.challengeCooldown=Math.max(0,this.herd.challengeCooldown-e);let t=this.herd.activeChallenge;if(t){t.timer-=e,t.pushTimer+=e;let n=this.aiDinos.find(e=>e.id===t.rivalId);if(!n||n.hp<=0){this._resolveChallenge(!0);return}n.yaw=Math.atan2(n.x-this.player.x,n.z-this.player.z)+Math.PI,t.pushTimer>=1.15&&(t.pushTimer=0,t.dominance=Math.max(0,t.dominance-(8+Math.random()*5)),n.callTimer=.5,n.attackTimer=.35),t.dominance<=0?this._resolveChallenge(!1):t.timer<=0&&this._resolveChallenge(t.dominance>=52)}else if(!this.herd.isPlayerAlpha){let t=this._getAlphaAi();if(!t){this._handleAlphaDeathSuccession();return}let n=Math.hypot(this.player.x-t.x,this.player.z-t.z);n>64?(this.herd.strayTimer+=e,this.herd.strayWarned||(this.herd.strayWarned=!0,this._toast(`Strayed from Alpha ${t.name}! Return to the herd.`),this.audio.playCall(`BROADCAST`,t.species,t.stats.sizeMult,!0,.35)),this._adjustStanding(-e*.75)):(this.herd.strayTimer=0,this.herd.strayWarned=!1,n<28&&this.herd.standing<62&&this._adjustStanding(e*.32)),this.herd.alphaRoutineTimer-=e,this.herd.alphaRoutineTimer<=0&&this._pickNextAlphaGoal(t)}else if(this.herd.standing<35&&!this.herd.betaChallengePrompt){let e=this.aiDinos.find(e=>e.isPlayerHerd&&e.hp>0&&e.growth>=.45);e&&(this.herd.betaChallengePrompt={rivalId:e.id,rivalName:e.name},this._toast(`Beta ${e.name} questions your leadership! Restore Standing or defend your crown.`))}}_pickNextAlphaGoal(e){let t=[`WATER`,`FOOD`,`REST`,`ROAM`],n=(t.indexOf(this.herd.alphaRoutine)+1)%t.length;if(this.herd.alphaRoutine=t[n],this.herd.alphaRoutineTimer=26+Math.random()*18,this.herd.alphaRoutine===`WATER`){let t=Math.atan2(e.z,e.x);this.herd.alphaGoal.set(Math.cos(t)*96,0,Math.sin(t)*96)}else if(this.herd.alphaRoutine===`FOOD`&&e.species.diet===`herbivore`){let e=this.world.floraPatches[Math.floor(Math.random()*this.world.floraPatches.length)];e&&this.herd.alphaGoal.set(e.x,0,e.z)}else{let e=Math.random()*Math.PI*2,t=115+Math.random()*130;this.herd.alphaGoal.set(Math.cos(e)*t,0,Math.sin(e)*t)}}_updateAiDinos(e){this._specialKindActive=null;let t=this.player,n=this._getAlphaAi();for(let r=this.aiDinos.length-1;r>=0;r--){let i=this.aiDinos[r];if(i.hp<=0)continue;i.attackCd=Math.max(0,i.attackCd-e),i.attackTimer=Math.max(0,i.attackTimer-e),i.tailSwipeTimer=Math.max(0,i.tailSwipeTimer-e),i.callTimer=Math.max(0,i.callTimer-e),i.grazeTimer=Math.max(0,i.grazeTimer-e),i.brokenLeg=Math.max(0,i.brokenLeg-e),i.isPlayerHerd&&this.mode===`playing`&&(i.growth+=e/(i.species.adultMinutes*60)*.7*A(i.growth),i.stats=o(i.species,i.growth,i.isAlpha),i.rig.root.scale.setScalar(i.stats.visualScale));let a=t?Math.hypot(i.x-t.x,i.z-t.z):50;if(i.lodTick-=e,i.lodTick<=0&&(i.lodTick=a<95?.16:a<220?.45:1,this._decideAiBehavior(i,t,n,a)),i.state===`REST`||i.state===`CHALLENGE`)i.resting=i.state===`REST`,i.speed=0;else{i.resting=!1;let t=i.goalX-i.x,n=i.goalZ-i.z,r=Math.hypot(t,n);if(r>2.2){let a=(i.state===`HUNT`||i.state===`FIGHT`||i.state===`FLEE`||i.isPlayerHerd&&r>22?i.stats.runSpeed*.86:i.stats.walkSpeed*.85)*(i.brokenLeg>0?.55:1);i.crippleTimer>0&&(a*=1-(i.crippleSlow||.2)),i.isPlayerHerd&&i.rallyTimer>0&&(a*=1+(i.rallyBoost||0)),i.speed=a,i.x+=t/r*a*e,i.z+=n/r*a*e;let o=Math.atan2(t,n)-i.yaw;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;i.yaw+=o*Math.min(1,e*6)}else i.speed=0,(i.state===`GRAZE`||i.state===`DRINK`)&&(i.grazeTimer=.5)}i.x=Math.max(-690,Math.min(690,i.x)),i.z=Math.max(-690,Math.min(690,i.z));let s=w2(i.x,i.z),c=Math.max(0,0-s),l=!!i.species.canSubmerge,u=!!i.species.isSwimmer,d=p2(i.rig),f=0-Math.max(.35*i.stats.visualScale,d-i.rig.root.position.y)+.18*Math.max(.6,i.stats.visualScale),p=!i.flying&&!l&&s<f-.1;if(i.swimming=(p||u&&c>.35)&&!i.flying,i.wading=!i.flying&&!i.swimming&&!l&&c>.25,i.flying&&i.species.canFly?(i.y=Math.max(6,s+(i.flightAlt||18)+Math.sin(this.elapsed*.8+r)*2.5),i.speed=i.stats.glideSpeed||14):i.y=l&&c>.55?Math.max(s+.1,-.85):i.diving&&c>.45?Math.max(s,f-(.75*i.stats.visualScale+.45)):p?Math.max(s,f-(i.sinkDepth||0)):s,i.rig.root.position.set(i.x,i.y,i.z),i.rig.root.rotation.y=i.yaw,i.rig.lodMesh){let e=a>170;i.rig.lodMesh.visible=e,i.rig.body.visible=!e}a<this.preset.far*.92&&(!i.rig.lodMesh||!i.rig.lodMesh.visible)&&g2(i.rig,{speed:i.speed,maxSpeed:i.stats.runSpeed,resting:i.resting,brokenLeg:i.brokenLeg,attackTimer:i.attackTimer,tailSwipeTimer:i.tailSwipeTimer,callTimer:i.callTimer,grazeTimer:i.grazeTimer,flying:i.flying,swimming:i.swimming,wading:i.wading,headSubmerged:i.headSubmerged,challengeDisplay:i.state===`CHALLENGE`},e),(c>.05||i.headSubmerged)&&(i.headWorldY=p2(i.rig),i.headSubmerged=!i.flying&&!l&&i.headWorldY<-.04,i.headSubmerged?(i.oxygen=Math.max(0,(i.oxygen??100)-e*(u?3.5:14)),i.drowning=i.oxygen<=.1,i.drowning&&(i.hp-=e*16,i.hp<=0)&&(this._spawnCarcass(i),this.scene.remove(i.rig.root),this.aiDinos.splice(r,1))):(i.drowning=!1,i.oxygen=Math.min(100,(i.oxygen??100)+e*28)))}}_decideAiBehavior(e,t,n,r){if(e.state!==`CHALLENGE`){if(!e.isPlayerHerd&&e.primalFearTimer>0&&t&&this.mode===`playing`){e.state=`FLEE`,e.targetId=null;let n=Math.atan2(e.z-t.z,e.x-t.x);e.goalX=e.x+Math.cos(n)*80,e.goalZ=e.z+Math.sin(n)*80}else if(e.isPlayerHerd&&t&&this.mode===`playing`){if(e.isAlpha&&!this.herd.isPlayerAlpha){if(r>34&&r<75){e.goalX=e.x,e.goalZ=e.z;return}let t=this._findNearestAi(e.x,e.z,26,e=>!e.isPlayerHerd&&e.species.diet===`carnivore`);if(t){let n=e.rallyTimer>0?1+(e.rallyBoost||0)*3:1;if(e.stats.weightKg*n>=t.stats.weightKg*.55){e.state=`FIGHT`,e.goalX=t.x,e.goalZ=t.z,this._aiTryAttackTarget(e,t);return}{e.state=`FLEE`;let n=Math.atan2(e.z-t.z,e.x-t.x);e.goalX=e.x+Math.cos(n)*55,e.goalZ=e.z+Math.sin(n)*55;return}}e.state=this.herd.alphaRoutine===`REST`&&Math.hypot(e.x-this.herd.alphaGoal.x,e.z-this.herd.alphaGoal.z)<8?`REST`:`ROAM`,e.goalX=this.herd.alphaGoal.x,e.goalZ=this.herd.alphaGoal.z;return}let i=this.herd.isPlayerAlpha?t.x:n?n.x:t.x,a=this.herd.isPlayerAlpha?t.z:n?n.z:t.z,o=this.herd.isPlayerAlpha?this.herd.currentOrder:`FOLLOW`,s=this.aiDinos.indexOf(e)*2.1+.6;if(o===`STAY`){e.state=`REST`;return}if(o===`FLEE`){e.state=`FLEE`,e.goalX=e.x+Math.cos(s)*45,e.goalZ=e.z+Math.sin(s)*45;return}if(o===`ATTACK`){let t=this._findNearestAi(i,a,60,e=>!e.isPlayerHerd);if(t){e.state=`FIGHT`;let n=e.species.diet===`carnivore`?3.5:1;e.goalX=t.x+Math.cos(s)*n,e.goalZ=t.z+Math.sin(s)*n,this._aiTryAttackTarget(e,t);return}}if(e.rallyTimer>0&&o!==`FLEE`){let t=1+(e.rallyBoost||0)*3,n=this._findNearestAi(e.x,e.z,30,e=>!e.isPlayerHerd&&e.species.diet===`carnivore`&&(e.state===`HUNT`||e.state===`FIGHT`));if(n&&e.stats.weightKg*t>=n.stats.weightKg*.55){e.state=`FIGHT`,e.goalX=n.x,e.goalZ=n.z,this._aiTryAttackTarget(e,n);return}}let c=o===`GROUP`?5.5:11.5;e.state=`FOLLOW_ALPHA`,e.goalX=i+Math.cos(s)*c,e.goalZ=a+Math.sin(s)*c}else{if(t&&this.mode===`playing`&&!t.burrowed&&r<42*Math.min(2.2,t.stats.sizeMult)){if(t.stats.weightKg>e.stats.weightKg*2.2){e.state=`FLEE`;let n=Math.atan2(e.z-t.z,e.x-t.x);e.goalX=e.x+Math.cos(n)*65,e.goalZ=e.z+Math.sin(n)*65;return}let n=32*(t.submerged?.25:t.species.stealthMult||1)*(1-Math.min(.6,this.mutVal(`silent_stalker`)*.8));if(!t.flying&&e.species.diet===`carnivore`&&e.species.id!==t.species.id&&r<n&&e.stats.weightKg>=t.stats.weightKg*.65){if(e.state=`HUNT`,e.goalX=t.x,e.goalZ=t.z,r<=e.stats.attackReach+t.stats.hitRadius&&e.attackCd<=0){e.attackCd=1.45,e.attackTimer=.45,this.audio.playAttack(e.stats.weightKg>2e3);let n=t.tuckTimer>0?.4:1;this._damagePlayer(e.stats.biteDamage*.72*n),t.bleeding=Math.min(100,t.bleeding+e.species.bleedPower*.65*n),e.species.id===`tyrannosaurus`&&(t.brokenLeg=Math.max(t.brokenLeg,8)),this._spawnBreathPuff(t.x,t.y+1.4*t.stats.visualScale,t.z,`#ef4444`,!1),t.hp<=0&&this._handlePlayerDeath(`Killed by ${e.isAlpha?`Alpha `:``}${e.species.name}`)}return}}if(e.stateTimer-=e.lodTick,e.stateTimer<=0){if(e.stateTimer=8+Math.random()*14,e.species.diet===`carnivore`&&this.carcasses.length>0){let t=this.carcasses.find(t=>Math.hypot(t.x-e.x,t.z-e.z)<65);if(t){e.state=`GRAZE`,e.goalX=t.x,e.goalZ=t.z;return}}if((this.timeOfDay>22||this.timeOfDay<4.5)&&Math.random()<.35){e.state=`REST`;return}e.state=e.species.diet===`herbivore`&&Math.random()<.4?`GRAZE`:`ROAM`;for(let t=0;t<6;t++){let t=e.x+(Math.random()-.5)*90,n=e.z+(Math.random()-.5)*90;if(w2(t,n)>1.8&&Math.hypot(t,n)<620){e.goalX=t,e.goalZ=n;break}}}}}}_aiTryAttackTarget(e,t){Math.hypot(t.x-e.x,t.z-e.z)<=e.stats.attackReach+t.stats.hitRadius&&e.attackCd<=0&&(e.attackCd=1.3,e.attackTimer=.4,this._damageAi(t,e.stats.biteDamage*.75,e.species.bleedPower*.6,!1,e))}_findNearestAi(e,t,n,r){let i=null,a=n;for(let n of this.aiDinos){if(n.hp<=0||!r(n))continue;let o=Math.hypot(n.x-e,n.z-t);o<a&&(a=o,i=n)}return i}_updateWorldObjects(e){for(let t=this.carcasses.length-1;t>=0;t--){let n=this.carcasses[t];n.rotTimer-=e,n.rotTimer<=0?this._removeCarcass(n):this._updateCarcassVisual(n,e)}for(let t=this.nests.length-1;t>=0;t--){let n=this.nests[t];if(n.hatchTimer-=e,n.hatchTimer<=0&&this.player){let e=this.player.species,r=e.memberNames[Math.floor(Math.random()*e.memberNames.length)];this._spawnAiDino(e.id,n.x+2,n.z+2,{growth:.03,isPlayerHerd:!0,isAlpha:!1,name:r,bond:85,standing:10}),this.scene.remove(n.mesh),this.nests.splice(t,1),this._toast(`Egg hatched! ${r} joined your herd.`)}}for(let t=this.particles.length-1;t>=0;t--){let n=this.particles[t];if(n.life-=e,n.life<=0)this.scene.remove(n.sprite),this.particles.splice(t,1);else{n.sprite.position.x+=n.vx*e,n.sprite.position.y+=n.vy*e,n.sprite.position.z+=n.vz*e;let t=n.sprite.scale.x+n.grow*e;n.sprite.scale.set(t,t,1),n.sprite.material.opacity=n.life/n.maxLife*.8}}for(let t=this.footprints.length-1;t>=0;t--){let n=this.footprints[t];if(n.life-=e,n.life<=0)this.scene.remove(n.mesh),this.footprints.splice(t,1);else{let e=n.baseOp||.52,t=n.maxLife||24;n.mesh.material.opacity=Math.min(e,n.life/t*e)}}for(let t=this.ripples.length-1;t>=0;t--){let n=this.ripples[t];if(n.life-=e,n.life<=0)this.scene.remove(n.mesh),this.ripples.splice(t,1);else{let e=1-n.life/n.maxLife,t=.7+e*2.8;n.mesh.scale.set(t,t,1),n.mesh.material.opacity=(1-e)*.62}}if(this.scentActive){if(this.scentTimer-=e,this.scentTimer<=0)this.scentActive=!1,this._clearScentSprites();else for(let t of this.scentSprites)t.phase+=e*3.2,t.sprite.position.y=t.baseY+Math.sin(t.phase)*.65,t.sprite.material.opacity=.62+Math.sin(t.phase*1.4)*.25}}_updateCamera(e){let t=this.player;if(!t)return;let n=this.saveState.options,r=this.input.camX,i=this.input.camY;if(Math.abs(r)>.01||Math.abs(i)>.01){let t=(n.invertX?-1:1)*(n.camSens||1),a=(n.invertY?-1:1)*(n.camSens||1);this.camYaw-=r*2.5*t*e,this.camPitch=Math.max(-.12,Math.min(1.05,this.camPitch+i*1.7*a*e))}let a=t.species.isSauropod?1.18:t.flying?1.72:1.52,o=Math.max(5.8,t.species.baseLength*a+t.species.baseHeight*.55)*t.stats.visualScale,s=Math.abs(o-this.camDistSmooth)>o*.35;this.camDistSmooth+=(o-this.camDistSmooth)*(s?1:Math.min(1,e*6));let c=t.species.baseHeight*.62*t.stats.visualScale,l=t.x+Math.sin(this.camYaw)*Math.cos(this.camPitch)*this.camDistSmooth,u=t.z+Math.cos(this.camYaw)*Math.cos(this.camPitch)*this.camDistSmooth,d=t.y+c+Math.sin(this.camPitch)*this.camDistSmooth,f=w2(l,u)+1.4,p=Math.max(f,d),m=(this.camShake||0)*.45,h=m>.01?(Math.random()-.5)*m:0,g=m>.01?(Math.random()-.5)*m:0;this.camera.position.set(l+h,p+g,u),this.camera.lookAt(t.x,t.y+c,t.z)}_resolveDinoCollisions(){let e=[];this.player&&this.player.hp>0&&!this.player.flying&&e.push({d:this.player,isPlayer:!0});for(let t of this.aiDinos)t.hp>0&&!t.flying&&e.push({d:t,isPlayer:!1});let t=e.length;for(let n=0;n<t;n++){let r=e[n].d,i=r.species.baseRadius*r.stats.visualScale*1.05,a=Math.max(1,r.stats.weightKg||100);for(let o=n+1;o<t;o++){let t=e[o].d,n=i+t.species.baseRadius*t.stats.visualScale*1.05,s=t.x-r.x,c=t.z-r.z,l=Math.hypot(s,c);if(l<n){l<.001&&(s=1,c=0,l=1);let e=n-l,i=s/l,o=c/l,u=Math.max(1,t.stats.weightKg||100),d=a+u,f=u/d*e,p=a/d*e;r.x-=i*f,r.z-=o*f,t.x+=i*p,t.z+=o*p;let m=w2(r.x,r.z);r.y>=m-.5&&(r.y=m),r.rig&&r.rig.root.position.set(r.x,r.y,r.z);let h=w2(t.x,t.z);t.y>=h-.5&&(t.y=h),t.rig&&t.rig.root.position.set(t.x,t.y,t.z)}}}}orbitCameraByDrag(e,t){let n=this.saveState.options,r=(n.invertX?-1:1)*(n.camSens||1),i=(n.invertY?-1:1)*(n.camSens||1);this.camYaw-=e*.0065*r,this.camPitch=Math.max(-.12,Math.min(1.05,this.camPitch+t*.005*i))}_toast(e){this.cb.onToast&&this.cb.onToast(e)}_emitHud(){if(!this.cb.onHudUpdate||!this.player)return;let e=this.player,t=a(e.growth,e.species),n=this._getAlphaAi(),r=this.aiDinos.filter(e=>e.isPlayerHerd&&e.hp>0),i=null,o=null;n&&!this.herd.isPlayerAlpha&&(i=Math.round(Math.hypot(n.x-e.x,n.z-e.z)),o=Math.atan2(n.x-e.x,n.z-e.z)),this.cb.onHudUpdate({species:e.species,hp:Math.round(e.hp),maxHp:e.stats.maxHp,stamina:Math.round(e.stamina),maxStamina:e.stats.maxStamina,hunger:Math.round(e.hunger),thirst:Math.round(e.thirst),dietBalance:Math.round(e.dietBalance),rest:Math.round(e.rest),bleeding:Math.round(e.bleeding),sick:(e.sickTimer||0)>0,mutationPending:e.mut?e.mut.pending.length:0,mutationCount:e.mut?Object.keys(e.mut.stacks).length:0,adrenal:(e.adrenalTimer||0)>0,brokenLeg:Math.ceil(e.brokenLeg),resting:e.resting,burrowed:e.burrowed,oxygen:Math.round(e.oxygen??100),headWorldY:Number((e.headWorldY??0).toFixed(2)),headSubmerged:!!e.headSubmerged,wading:!!e.wading,drowning:e.drowning,flying:!!e.flying,altitude:Math.round(e.altitude||0),inThermal:!!e.inThermal,swimming:!!e.swimming,submerged:!!e.submerged,constricting:(e.constrictTimer||0)>0,tucked:(e.tuckTimer||0)>0,herdLabel:e.species.herdLabel||(e.species.canFly?`Flock`:`Pack`),dragging:!!e.draggingCarcassId,scentActive:this.scentActive,growth:e.growth,stage:t,weightFormatted:s(e.stats.weightKg),weightKg:e.stats.weightKg,sizeMult:e.stats.sizeMult,isAlphaVisual:e.rig.isAlphaVisual,specialCd:e.specialCd,biome:E2(e.x,e.z),timeOfDay:this.timeOfDay,daysSurvived:this.daysSurvived,weather:this.weather,camYaw:this.camYaw,herd:{isPlayerAlpha:this.herd.isPlayerAlpha,playerRank:this.herd.playerRank,standing:Math.round(this.herd.standing),alphaName:this.herd.alphaName,alphaDist:i,alphaBearing:o,memberCount:r.length,currentOrder:this.herd.currentOrder,canChallenge:this.canChallengeAlpha(),challengeCooldown:Math.ceil(this.herd.challengeCooldown),activeChallenge:this.herd.activeChallenge?{...this.herd.activeChallenge}:null,betaChallengePrompt:this.herd.betaChallengePrompt?{...this.herd.betaChallengePrompt}:null,strayed:this.herd.strayWarned}})}getDebugSnapshot(){let e=this.player;return{mode:this.mode,timeOfDay:this.timeOfDay,weather:this.weather,scentActive:this.scentActive,scentSpriteCount:this.scentSprites.length,aiCount:this.aiDinos.length,graphicsQuality:this.saveState.options.graphicsQuality||`high`,ambientLifeEnabled:!!this.ambientLife?.enabled,footprintsCount:this.footprints.length,footprintsOpacitySum:this.footprints.reduce((e,t)=>e+(t.mesh?.material?.opacity||0),0),ripplesCount:this.ripples.length,carcassCount:this.carcasses.length,carcasses:this.carcasses.map(e=>({id:e.id,decayStage:e.decayStage,meat:e.meat,rotTimer:e.rotTimer})),nestCount:this.nests.length,player:e?{speciesId:e.species.id,x:e.x,y:e.y,z:e.z,hp:e.hp,maxHp:e.stats.maxHp,hunger:e.hunger,thirst:e.thirst,stamina:e.stamina,growth:e.growth,sizeMult:e.stats.sizeMult,visualScale:e.stats.visualScale,weightKg:e.stats.weightKg,stage:a(e.growth,e.species),speed:e.speed,flying:!!e.flying,altitude:e.altitude||0,inThermal:!!e.inThermal,wading:!!e.wading,swimming:!!e.swimming,submerged:!!e.submerged,diving:!!e.diving,oxygen:e.oxygen??100,headWorldY:e.headWorldY??0,headSubmerged:!!e.headSubmerged,drowning:!!e.drowning,constricting:(e.constrictTimer||0)>0,tucked:(e.tuckTimer||0)>0,isAlpha:e.isAlpha,isAlphaVisual:e.rig.isAlphaVisual,resting:e.resting,kills:e.kills,wetness:e.wetness||0,blinkCount:e.rig?.blinkCount||0,blinkAmount:e.rig?.blinkAmount||0,breathPhase:e.rig?.breathPhase||0,breathScale:e.rig?.breathScale||1}:null,herd:{isPlayerAlpha:this.herd.isPlayerAlpha,playerRank:this.herd.playerRank,standing:this.herd.standing,alphaName:this.herd.alphaName,currentOrder:this.herd.currentOrder,canChallenge:this.canChallengeAlpha(),activeChallenge:this.herd.activeChallenge,members:this.aiDinos.filter(e=>e.isPlayerHerd).map(e=>({id:e.id,name:e.name,isAlpha:e.isAlpha,isAlphaVisual:e.rig.isAlphaVisual,growth:e.growth,sizeMult:e.stats.sizeMult,x:e.x,z:e.z}))},saveActiveDino:!!this.saveState.activeDino,legacyCount:this.saveState.legacy.length}}},T4=class{constructor(e){this.canvas=e,this.renderer=new sy({canvas:e,antialias:!0,alpha:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.18,this.scene=new va,this.camera=new Tm(38,1.4,.1,100);let t=new pm(`#e8f6ff`,`#5c6e46`,1.35),n=new th(`#fff4dc`,1.85);n.position.set(8,11,10);let r=new th(`#d6eaff`,.75);r.position.set(-9,5,7);let i=new th(`#ffd9a0`,.65);i.position.set(-6,8,-10),this.scene.add(t,n,r,i);let a=new rl(new Su(3.2,3.8,.45,28),new gp({color:`#334a36`,roughness:.88}));a.position.y=-.25,this.scene.add(a),this.rig=null,this.angle=.78,this.running=!1,this.raf=0,this.last=performance.now()}setSpecies(e,t=!1){this.rig&&this.scene.remove(this.rig.root),this.rig=d2(e,{isAlpha:t});let n=3.95/Math.max(2.6,e.baseLength*.92,(e.wingspan||0)*.56,e.baseHeight*1.18);this.rig.root.scale.setScalar(n),this.scene.add(this.rig.root);let r=Math.max(.55,e.baseHeight*n*.46);this.camera.position.set(0,r+.85,4.75),this.camera.lookAt(0,r,0)}start(){if(this.running)return;this.running=!0,this.last=performance.now();let e=t=>{if(!this.running)return;this.raf=requestAnimationFrame(e);let n=Math.min(.05,(t-this.last)/1e3);this.last=t;let r=this.canvas.clientWidth||240,i=this.canvas.clientHeight||160;this.renderer.setSize(r,i,!1),this.camera.aspect=r/Math.max(1,i),this.camera.updateProjectionMatrix(),this.rig&&(this.angle+=n*.52,this.rig.root.rotation.y=this.angle,g2(this.rig,{speed:1.5,maxSpeed:10},n)),this.renderer.render(this.scene,this.camera)};this.raf=requestAnimationFrame(e)}stop(){this.running=!1,cancelAnimationFrame(this.raf)}dispose(){this.stop(),this.renderer.dispose()}};function E4(e,{onHatch:t,onClose:n}){let r=`all`,i=c[0],a=!1,o=null,l={all:c.length,carnivore:c.filter(e=>e.category===`carnivore`).length,herbivore:c.filter(e=>e.category===`herbivore`).length,flyer_swimmer:c.filter(e=>e.category===`flyer_swimmer`).length};function u(){let d=c.filter(e=>r===`all`||e.category===r);d.includes(i)||(i=d[0]),e.innerHTML=`
      <div class="pi-modal-backdrop" id="speciesModal">
        <div class="pi-modal pi-modal-wide">
          <div class="pi-modal-head">
            <div class="pi-modal-title-wrap">
              <h2>SELECT SPECIES</h2>
              <span class="pi-sub">Hardcore Permadeath • 16 Species</span>
            </div>
            <div class="pi-tabs" role="tablist">
              <button class="pi-tab ${r===`all`?`active`:``}" data-filter="all">All (${l.all})</button>
              <button class="pi-tab ${r===`carnivore`?`active`:``}" data-filter="carnivore">Carnivores (${l.carnivore})</button>
              <button class="pi-tab ${r===`herbivore`?`active`:``}" data-filter="herbivore">Herbivores (${l.herbivore})</button>
              <button class="pi-tab ${r===`flyer_swimmer`?`active`:``}" data-filter="flyer_swimmer">Fly &amp; Swim (${l.flyer_swimmer})</button>
            </div>
            <button class="pi-btn-close" id="btnCloseSpecies" aria-label="Close">✕</button>
          </div>
          <div class="pi-species-body">
            <div class="pi-species-list" id="speciesList">
              ${d.map(e=>`
                <button class="pi-sp-card ${e.id===i.id?`selected`:``}" data-sp="${e.id}">
                  <span class="pi-sp-name">${e.name}</span>
                  <span class="pi-sp-tags">
                    <span class="pi-sp-tag ${e.diet}">${e.diet===`carnivore`?`Carn`:`Herb`}</span>
                    <span class="pi-sp-meta">${e.sizeClass||`Med`} • ${e.difficulty||`Med`}</span>
                  </span>
                </button>
              `).join(``)}
            </div>
            <div class="pi-species-detail">
              <div class="pi-preview-wrap">
                <canvas id="speciesPreviewCanvas"></canvas>
                <button class="pi-alpha-toggle ${a?`on`:``}" id="btnPreviewAlpha">
                  ${a?`★ Alpha`:`☆ Alpha`}
                </button>
              </div>
              <div class="pi-sp-column"><div class="pi-sp-info">
                <div class="pi-sp-title-row">
                  <h3>${i.name}</h3>
                  <span class="pi-pill ${i.diet}">${i.tier}</span>
                </div>
                <div class="pi-sp-badges">
                  <span class="pi-badge">${i.diet===`carnivore`?`Carnivore`:`Herbivore`}</span>
                  <span class="pi-badge">${i.sizeClass||`Medium`}</span>
                  <span class="pi-badge diff-${(i.difficulty||`medium`).toLowerCase()}">${i.difficulty||`Medium`}</span>
                </div>
                <p class="pi-sp-desc">${i.description}</p>
                <div class="pi-stat-grid">
                  <div><span>Adult Weight</span><strong>${s(i.adultWeightKg)}</strong></div>
                  <div><span>To Adult</span><strong>${i.adultMinutes} min</strong></div>
                  <div><span>Special</span><strong>${i.specialName}</strong></div>
                  <div><span>${i.herdLabel||`Alpha`} Duel</span><strong>${i.contestName}</strong></div>
                </div>
              </div>
              <div class="pi-sp-actions">
                <button class="pi-btn-primary" id="btnHatchSpecies">HATCH AS ${i.name.toUpperCase()}</button>
              </div>
            </div>
            </div>
          </div>
        </div>
      </div>
    `;let f=e.querySelector(`#speciesPreviewCanvas`);o&&o.dispose(),o=new T4(f),o.setSpecies(i,a),o.start(),e.querySelectorAll(`[data-filter]`).forEach(e=>{e.addEventListener(`click`,()=>{r=e.dataset.filter,u()})}),e.querySelectorAll(`[data-sp]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=c.find(t=>t.id===e.dataset.sp);t&&(i=t,u())})}),e.querySelector(`#btnPreviewAlpha`).addEventListener(`click`,()=>{a=!a,u()}),e.querySelector(`#btnHatchSpecies`).addEventListener(`click`,()=>{o&&o.dispose(),t(i.id)}),e.querySelector(`#btnCloseSpecies`).addEventListener(`click`,()=>{o&&o.dispose(),n()})}u()}function e3(e,t,{onClose:n}){e.innerHTML=`
    <div class="pi-modal-backdrop" id="legacyModal">
      <div class="pi-modal">
        <div class="pi-modal-head">
          <div>
            <h2>LEGACY HALL OF PAST LIVES</h2>
            <span class="pi-sub">Hardcore Record • No Power Carries Over</span>
          </div>
          <button class="pi-btn-close" id="btnCloseLegacy" aria-label="Close">✕</button>
        </div>
        <div class="pi-modal-scroll">
          ${t.length===0?`<div class="pi-empty">No past lives recorded yet. Every dinosaur you lose to the island is remembered here.</div>`:`<table class="pi-legacy-table">
                <thead>
                  <tr><th>Species</th><th>Stage &amp; Size</th><th>Rank</th><th>Days</th><th>Kills</th><th>Mutations</th><th>Cause of Death</th></tr>
                </thead>
                <tbody>
                  ${t.map(e=>`
                    <tr>
                      <td><strong>${e.speciesName}</strong></td>
                      <td>${e.stageLabel} (${e.sizeMult}x • ${s(e.weightKg)})</td>
                      <td>${e.peakRank}</td>
                      <td>${e.daysSurvived}d</td>
                      <td>${e.kills}</td>
                      <td class="pi-legacy-muts">${Array.isArray(e.mutations)&&e.mutations.length?e.mutations.map(e=>`<span class="pi-legacy-mut" title="`+e.name+`">`+(e.icon||``)+` `+e.name+(e.stacks>1?` `+[``,`I`,`II`,`III`,`IV`,`V`][e.stacks]:``)+`</span>`).join(` `):`<span class="pi-legacy-none">-</span>`}</td>
                      <td class="pi-cause">${e.causeOfDeath}</td>
                    </tr>
                  `).join(``)}
                </tbody>
              </table>`}
        </div>
      </div>
    </div>
  `,e.querySelector(`#btnCloseLegacy`).addEventListener(`click`,n)}function t3(e,t,{onChange:n,onClose:r}){let i={...t};e.innerHTML=`
    <div class="pi-modal-backdrop" id="optionsModal">
      <div class="pi-modal">
        <div class="pi-modal-head">
          <div>
            <h2>OPTIONS &amp; CONTROLS</h2>
            <span class="pi-sub">Touch, Keyboard &amp; Gamepad Settings</span>
          </div>
          <button class="pi-btn-close" id="btnCloseOpts" aria-label="Close">✕</button>
        </div>
        <div class="pi-modal-scroll pi-opts-grid">
          <label class="pi-opt-toggle">
            <span>Invert Y Axis</span>
            <input type="checkbox" id="optInvertY" ${i.invertY?`checked`:``} />
          </label>
          <label class="pi-opt-toggle">
            <span>Invert X Axis</span>
            <input type="checkbox" id="optInvertX" ${i.invertX?`checked`:``} />
          </label>
          <label class="pi-opt-toggle">
            <span>Swap X / Y Axes</span>
            <input type="checkbox" id="optSwapXY" ${i.swapXY?`checked`:``} />
          </label>
          <label class="pi-opt-toggle">
            <span>Show Compass</span>
            <input type="checkbox" id="optShowCompass" ${i.showCompass?`checked`:``} />
          </label>
          <label class="pi-opt-range">
            <span>Move Sensitivity (<b id="valMoveSens">${i.moveSens.toFixed(1)}</b>)</span>
            <input type="range" id="optMoveSens" min="0.5" max="1.8" step="0.1" value="${i.moveSens}" />
          </label>
          <label class="pi-opt-range">
            <span>Camera Sensitivity (<b id="valCamSens">${i.camSens.toFixed(1)}</b>)</span>
            <input type="range" id="optCamSens" min="0.5" max="2.0" step="0.1" value="${i.camSens}" />
          </label>
          <label class="pi-opt-select">
            <span>Render Distance</span>
            <select id="optRenderDistance">
              ${Object.entries(p).map(([e,t])=>`
                <option value="${e}" ${i.renderDistance===e?`selected`:``}>${t.label} (${t.far}m)</option>
              `).join(``)}
            </select>
          </label>
          <label class="pi-opt-select">
            <span>Graphics Quality</span>
            <select id="optGraphicsQuality">
              ${Object.entries(m).map(([e,t])=>`
                <option value="${e}" ${(i.graphicsQuality||`high`)===e?`selected`:``}>${t.label}</option>
              `).join(``)}
            </select>
          </label>
          <label class="pi-opt-range">
            <span>Master Volume (<b id="valMasterVol">${Math.round(i.masterVolume*100)}%</b>)</span>
            <input type="range" id="optMasterVol" min="0" max="1" step="0.05" value="${i.masterVolume}" />
          </label>
        </div>
      </div>
    </div>
  `;let a=()=>{let t={invertY:e.querySelector(`#optInvertY`).checked,invertX:e.querySelector(`#optInvertX`).checked,swapXY:e.querySelector(`#optSwapXY`).checked,showCompass:e.querySelector(`#optShowCompass`).checked,moveSens:parseFloat(e.querySelector(`#optMoveSens`).value),camSens:parseFloat(e.querySelector(`#optCamSens`).value),renderDistance:e.querySelector(`#optRenderDistance`).value,graphicsQuality:e.querySelector(`#optGraphicsQuality`).value,masterVolume:parseFloat(e.querySelector(`#optMasterVol`).value)};e.querySelector(`#valMoveSens`).textContent=t.moveSens.toFixed(1),e.querySelector(`#valCamSens`).textContent=t.camSens.toFixed(1),e.querySelector(`#valMasterVol`).textContent=`${Math.round(t.masterVolume*100)}%`,n(t)};e.querySelectorAll(`input, select`).forEach(e=>e.addEventListener(`change`,a)),e.querySelector(`#btnCloseOpts`).addEventListener(`click`,r)}function n3(e,t,{onChallenge:n,onBuildNest:r,onRestQuit:i,onClose:o,onMutations:c}){let l=t.player,u=t.herd,d=a(l.growth);e.innerHTML=`
    <div class="pi-modal-backdrop" id="statusModal">
      <div class="pi-modal">
        <div class="pi-modal-head">
          <div>
            <h2>${l.speciesId.toUpperCase()} • ${d.label.toUpperCase()}</h2>
            <span class="pi-sub">Uncapped Growth &amp; Herd Hierarchy</span>
          </div>
          <button class="pi-btn-close" id="btnCloseStatus" aria-label="Close">✕</button>
        </div>
        <div class="pi-modal-scroll pi-status-grid">
          <div class="pi-card">
            <h4>UNCAPPED GROWTH &amp; SIZE</h4>
            <div class="pi-kv"><span>Stage</span><strong>${d.label}</strong></div>
            <div class="pi-kv"><span>Size Scale</span><strong>${l.sizeMult.toFixed(2)}x Adult</strong></div>
            <div class="pi-kv"><span>Weight</span><strong>${s(l.weightKg)}</strong></div>
            <div class="pi-kv"><span>Next Milestone</span><strong>${d.nextLabel} (${Math.round(d.stagePct)}%)</strong></div>
            <div class="pi-bar-track"><div class="pi-bar-fill gold" style="width:${d.stagePct}%"></div></div>
            <p class="pi-note">Growth never stops: after Adult, you keep growing into Prime, Elder &amp; Ancient on a diminishing curve.</p>
          </div>
          <div class="pi-card">
            <h4>HERD / PACK HIERARCHY</h4>
            <div class="pi-kv"><span>Your Rank</span><strong>${u.playerRank} ${l.isAlphaVisual?`★`:``}</strong></div>
            <div class="pi-kv"><span>Standing</span><strong>${Math.round(u.standing)} / 100</strong></div>
            <div class="pi-kv"><span>Current Alpha</span><strong>${u.isPlayerAlpha?`You (Alpha)`:u.alphaName}</strong></div>
            <div class="pi-kv"><span>Companions</span><strong>${u.members.length} alive</strong></div>
            <div class="pi-bar-track"><div class="pi-bar-fill emerald" style="width:${Math.min(100,u.standing)}%"></div></div>
          </div>
        </div>
        <div class="pi-modal-actions pi-status-actions">
            <div class="pi-card-btns">
              ${u.isPlayerAlpha?`<span class="pi-badge-alpha">Pack Orders Unlocked on HUD</span>`:`<button class="pi-btn-primary ${u.canChallenge?``:`disabled`}" id="btnModalChallenge" ${u.canChallenge?``:`disabled`}>
                    ${u.canChallenge?`CHALLENGE ALPHA`:`Need Sub-Adult & 70 Standing`}
                  </button>`}
              <button class="pi-btn-sec" id="btnModalNest" ${l.growth>=.8?``:`disabled`}>Build Nest (Adult+)</button>
              <button class="pi-btn-sec" id="btnModalMutations">Mutations${t.player.mutationPending?` (`+t.player.mutationPending+`)`:``}</button>
              <button class="pi-btn-danger" id="btnModalRestQuit">Safe Rest &amp; Quit</button>
            </div>
        </div>
      </div>
    </div>
  `,e.querySelector(`#btnCloseStatus`).addEventListener(`click`,o);let f=e.querySelector(`#btnModalChallenge`);f&&!f.disabled&&f.addEventListener(`click`,()=>{o(),n()});let p=e.querySelector(`#btnModalNest`);p&&!p.disabled&&p.addEventListener(`click`,()=>{o(),r()});let m=e.querySelector(`#btnModalMutations`);m&&m.addEventListener(`click`,()=>{c&&c()}),e.querySelector(`#btnModalRestQuit`).addEventListener(`click`,()=>{o(),i()})}function r3(e,t,{onHatchNew:n,onMainMenu:r}){e.innerHTML=`
    <div class="pi-modal-backdrop pi-death-backdrop" id="deathModal">
      <div class="pi-modal pi-death-modal">
        <h2>YOUR DINOSAUR HAS PERISHED</h2>
        <p class="pi-death-cause">${t.causeOfDeath}</p>
        <div class="pi-death-stats">
          <div><span>Species</span><strong>${t.speciesName}</strong></div>
          <div><span>Stage &amp; Size</span><strong>${t.stageLabel} (${t.sizeMult}x • ${s(t.weightKg)})</strong></div>
          <div><span>Peak Rank</span><strong>${t.peakRank}</strong></div>
          <div><span>Survived</span><strong>${t.daysSurvived} Days • ${t.kills} Kills</strong></div>
        </div>
        <p class="pi-note">Hardcore Permadeath: Active save wiped. This life has been etched into your Legacy Hall.</p>
        <div class="pi-death-btns">
          <button class="pi-btn-primary" id="btnDeathHatch">HATCH NEW DINOSAUR</button>
          <button class="pi-btn-sec" id="btnDeathMenu">MAIN MENU</button>
        </div>
      </div>
    </div>
  `,e.querySelector(`#btnDeathHatch`).addEventListener(`click`,n),e.querySelector(`#btnDeathMenu`).addEventListener(`click`,r)}function i3(e){return String(e??``).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e])}function a3(e,t){let n=``;for(let r=1;r<=t;r++)n+=`<i class="pi-mut-pip`+(r<=e?` on`:``)+`"></i>`;return`<span class="pi-mut-pips" aria-label="Stack `+e+` of `+t+`">`+n+`</span>`}function o3(e,t,{onChoose:n,onClose:r,view:i=null}){let a=t.pick,o=e=>[`0`,`I`,`II`,`III`,`IV`,`V`][e]||String(e),s=[{id:`all`,label:`All`},{id:`survival`,label:`Survival`},{id:`mobility`,label:`Mobility`},{id:`offense`,label:`Offense`},{id:`senses`,label:`Senses & Herd`},{id:`apex`,label:`Apex`}],c=(e,t)=>t===`all`||(t===`senses`?e.category===`senses`||e.category===`social`:e.category===t),l=e=>e.locked?`🔒 Unlocks at Ancient`:e.maxed?`MAX: `+e.effect:`Stack `+o(e.nextStacks)+`: `+e.effect;e.innerHTML=`
    <div class="pi-modal-backdrop pi-mut-backdrop" id="mutationPicker">
      <div class="pi-modal pi-mut-picker pi-ml-picker" role="dialog" aria-label="Choose a mutation">
        <div class="pi-modal-head pi-mut-head pi-ml-head">
          <div class="pi-mut-title-wrap pi-ml-title">
            <h2>MUTATION · ${i3(a.label.toUpperCase())}</h2>
            <span class="pi-ml-progress" id="mutationProgress">Pick ${t.pickNumber||1} of ${t.picksPerStage||3}</span>
            <span class="pi-sub">${t.remaining} pick${t.remaining===1?``:`s`} remaining · stack what you own to grow stronger</span>
          </div>
          <button class="pi-btn-sec pi-mut-later" id="btnMutationLater">LATER</button>
        </div>
        <div class="pi-ml-tabs" role="tablist" aria-label="Mutation categories">
          ${s.map(e=>`<button role="tab" class="pi-ml-tab ${e.id===`apex`?`apex`:``} ${e.id===`all`?`active`:``}" data-filter="${e.id}" aria-selected="${e.id===`all`}">${e.label}<span class="pi-ml-count">${t.choices.filter(t=>c(t,e.id)).length}</span></button>`).join(``)}
        </div>
        <div class="pi-ml-grid" id="mutationList" role="tabpanel" aria-label="Mutations">
          ${t.choices.map(e=>`
            <button class="pi-ml-tile ${e.apex?`apex`:``} ${e.locked?`locked`:``} ${e.maxed?`maxed`:``} ${e.currentStacks>0?`owned`:``}"
              data-mut="${e.id}" data-category="${e.category}" style="--mut-color:${e.color}" aria-pressed="false" ${e.locked||e.maxed?`aria-disabled="true"`:``}
              title="${i3(e.name+` — `+l(e))}">
              <span class="pi-ml-icon" aria-hidden="true">${e.icon}</span>
              <span class="pi-ml-name">${i3(e.name)}</span>
              <span class="pi-ml-level">${e.locked?`<span aria-hidden="true">🔒</span>`:a3(e.currentStacks,e.maxStacks)}${e.maxed?`<b>MAX</b>`:e.locked?``:e.currentStacks>0?`<b>`+o(e.currentStacks)+`</b>`:``}</span>
              <span class="pi-ml-effect">${i3(l(e))}</span>
            </button>
          `).join(``)}
        </div>
        <div class="pi-ml-footer">
          <div class="pi-ml-detail" id="mutationDetail" aria-live="polite">
            <div class="pi-ml-placeholder">Tap a mutation to see its full effect. Further stacks give diminishing gains.</div>
          </div>
          <button class="pi-btn-primary pi-ml-confirm" id="btnMutationConfirm" disabled>CONFIRM</button>
        </div>
      </div>
    </div>
  `;let u=e.querySelector(`#mutationPicker`),d=u.querySelector(`#mutationList`),f=u.querySelector(`#mutationDetail`),p=u.querySelector(`#btnMutationConfirm`),m=[...u.querySelectorAll(`[data-mut]`)],h=[...u.querySelectorAll(`[data-filter]`)],g=null,_=!1,v=()=>{for(let e of m){let t=!!(g&&e.dataset.mut===g.id);e.classList.toggle(`selected`,t),e.setAttribute(`aria-pressed`,String(t))}if(!g){f.innerHTML=`<div class="pi-ml-placeholder">Tap a mutation to see its full effect. Further stacks give diminishing gains.</div>`,p.disabled=!0,p.textContent=`CONFIRM`;return}let e=g,t;t=e.locked?`<div class="pi-ml-detail-next"><b>Unlocks at Ancient.</b> Stack I: ${i3(e.effect)}</div>`:e.maxed?`<div class="pi-ml-detail-next"><b>MAX — Stack ${o(e.currentStacks)}:</b> ${i3(e.effect)}</div>`:e.currentStacks>0?`<div class="pi-ml-detail-next"><b>Stack ${o(e.nextStacks)}:</b> ${i3(e.effect)}</div>
              <div class="pi-ml-detail-now"><b>Now (Stack ${o(e.currentStacks)}):</b> ${i3(e.currentEffect)}</div>`:`<div class="pi-ml-detail-next"><b>Stack I:</b> ${i3(e.effect)}</div>`;let n=e.locked?`Apex · Locked`:(e.apex?`Apex · `:``)+(e.currentStacks>0?(e.maxed?`MAX`:`Current`)+`: Stack `+o(e.currentStacks)+` (`+e.currentStacks+`/`+e.maxStacks+`)`:`Not owned (0/`+e.maxStacks+`)`);f.style.setProperty(`--mut-color`,e.color),f.innerHTML=`<div class="pi-ml-detail-title"><span aria-hidden="true">${e.icon}</span> <strong>${i3(e.name)}</strong><span class="pi-ml-detail-owned">${i3(n)}</span></div>${t}`,p.disabled=!!(e.locked||e.maxed||_),p.textContent=e.locked?`LOCKED`:e.maxed?`MAX`:`CONFIRM`};for(let e of m)e.addEventListener(`click`,()=>{_||(g=t.choices.find(t=>t.id===e.dataset.mut)||null,v())});for(let e of h)e.addEventListener(`click`,()=>{let n=e.dataset.filter;for(let t of h)t.classList.toggle(`active`,t===e),t.setAttribute(`aria-selected`,String(t===e));for(let e of m){let r=t.choices.find(t=>t.id===e.dataset.mut);e.classList.toggle(`hidden`,!c(r,n))}d.scrollTop=0,g&&!c(g,n)&&(g=null,v())});if(p.addEventListener(`click`,()=>{if(_||!g||g.locked||g.maxed)return;_=!0,p.disabled=!0;let e=h.find(e=>e.classList.contains(`active`));n(g.id,{filter:e?e.dataset.filter:`all`,scrollTop:d.scrollTop})}),i){let e=h.find(e=>e.dataset.filter===i.filter);e&&e.click(),d.scrollTop=i.scrollTop||0}u.querySelector(`#btnMutationLater`).title=`Keep remaining picks for later`,u.querySelector(`#btnMutationLater`).addEventListener(`click`,r)}function s3(e,t,{onClose:n,onOpenPicker:r}){let i=t?.owned||[],a=t?.pending||[];e.innerHTML=`
    <div class="pi-modal-backdrop" id="mutationsPanel">
      <div class="pi-modal pi-mut-panel">
        <div class="pi-modal-head">
          <div>
            <h2>MUTATIONS</h2>
            <span class="pi-sub">${i3(t?.stage||``)} · ${i.length} mutation${i.length===1?``:`s`} · lost on death</span>
          </div>
          <button class="pi-btn-close" id="btnCloseMutations" aria-label="Close">✕</button>
        </div>
        <div class="pi-modal-scroll pi-mut-list">
          ${a.length?`<div class="pi-mut-pending-note">✦ `+a.length+` mutation pick`+(a.length>1?`s`:``)+` available</div>`:``}
          ${i.length===0?`<div class="pi-empty">No mutations yet. Reach Juvenile to earn your first mutation pick.</div>`:i.map(e=>`
              <div class="pi-mut-row ${e.apex?`apex`:``}" data-owned="${e.id}">
                <span class="pi-mut-row-icon" aria-hidden="true">${e.icon}</span>
                <span class="pi-mut-row-body">
                  <span class="pi-mut-row-title">
                    <strong>${i3(e.name)}</strong>
                    <span class="pi-mut-stack ${e.stacks>1?`up`:``}">${e.apex?`Apex `:`Stack `}${[``,`I`,`II`,`III`,`IV`,`V`][e.stacks]}</span>
                    ${a3(e.stacks,e.maxStacks)}
                  </span>
                  <span class="pi-mut-row-effect">${i3(e.effect)}</span>
                </span>
              </div>
            `).join(``)}
        </div>
        <div class="pi-modal-actions pi-mut-panel-actions">
          ${a.length?`<button class="pi-btn-primary" id="btnPanelMutate">CHOOSE MUTATION (`+a.length+`)</button>`:``}
          <button class="pi-btn-sec" id="btnMutationsBack">BACK</button>
        </div>
      </div>
    </div>
  `,e.querySelector(`#btnCloseMutations`).addEventListener(`click`,n),e.querySelector(`#btnMutationsBack`).addEventListener(`click`,n);let o=e.querySelector(`#btnPanelMutate`);o&&r&&o.addEventListener(`click`,r)}`serviceWorker`in navigator&&window.addEventListener(`load`,()=>{navigator.serviceWorker.register(`./sw.js`).catch(()=>{})});var c3=function(){try{let e=localStorage.getItem(g);if(!e)return v();let t=JSON.parse(e);return{version:`1.3.1`,options:{..._,...t.options||{}},activeDino:t.activeDino||null,legacy:Array.isArray(t.legacy)?t.legacy.slice(0,50):[]}}catch{return v()}}(),l3=document.getElementById(`app`);l3.innerHTML=`
  <canvas id="gameCanvas"></canvas>

  <div id="menuOverlay">
    <div class="pi-brand">
      <div class="pi-brand-kicker">HARDCORE DINOSAUR SURVIVAL</div>
      <h1>PRIMAL ISLE</h1>
      <p class="pi-brand-desc">Hatch as a fragile newborn under your Alpha's wing. Grow without limit, earn Standing, challenge for leadership, and survive a living prehistoric island.</p>
      <p class="pi-brand-tagline">Hatch, grow without limit, and fight to become the Alpha.</p>
      <div class="pi-menu-buttons">
        <button class="pi-btn-primary hidden" id="btnContinueLife">CONTINUE SAVED DINOSAUR</button>
        <button class="pi-btn-primary" id="btnNewLife">HATCH NEW DINOSAUR</button>
        <button class="pi-btn-sec" id="btnLegacy">LEGACY HALL</button>
        <button class="pi-btn-sec" id="btnMenuOptions">OPTIONS</button>
      </div>
    </div>
    <div class="pi-menu-footer">
      <span>Single-Player Living AI Ecosystem • Permadeath Enabled</span>
      <span class="pi-version-tag" id="versionTag">v1.3.1</span>
    </div>
  </div>

  <div id="hudLayer" class="hidden">
    <div id="vitalsPanel">
      <div class="pi-vital-head">
        <span id="hudSpecies">Utahraptor</span>
        <span class="pi-vital-meta" id="hudStage">Hatchling • 0.30x</span>
      </div>
      <div class="pi-vbar-row"><span>HP</span><div class="pi-vbar"><div class="v-hp" id="barHp" style="width:100%"></div></div></div>
      <div class="pi-vbar-row"><span>STM</span><div class="pi-vbar"><div class="v-stam" id="barStam" style="width:100%"></div></div></div>
      <div class="pi-vbar-row"><span>FOD</span><div class="pi-vbar"><div class="v-food" id="barFood" style="width:88%"></div></div></div>
      <div class="pi-vbar-row"><span>H2O</span><div class="pi-vbar"><div class="v-water" id="barWater" style="width:88%"></div></div></div>
      <div class="pi-vbar-row"><span>GRW</span><div class="pi-vbar"><div class="v-grow" id="barGrow" style="width:10%"></div></div></div>
      <div class="pi-vbar-row hidden" id="rowOxygen"><span>O2</span><div class="pi-vbar"><div class="v-oxygen" id="barOxygen" style="width:100%"></div></div></div>
      <div id="statusPills"></div>
    </div>

    <div id="compassPanel">
      <div class="pi-compass-row">
        <span id="compassLeft">W</span>
        <span id="compassCenter">N</span>
        <span id="compassRight">E</span>
      </div>
      <div class="pi-compass-sub" id="hudBiomeTime">Lush Jungle • 09:30 • Clear</div>
    </div>

    <div id="topRightWrap">
      <div id="herdPanel">
        <div class="pi-herd-row">
          <span id="hudRank">Hatchling</span>
          <span id="hudStanding">Stand 18</span>
        </div>
        <div class="pi-herd-sub" id="hudAlphaLine">Alpha: Vexclaw (10m)</div>
        <div class="pi-herd-bar"><div id="barStanding" style="width:18%"></div></div>
      </div>
      <div class="pi-top-btns">
        <button class="pi-icon-btn" id="btnHudStatus" title="Growth &amp; Herd">HERD</button>
        <button class="pi-icon-btn" id="btnHudOpts" title="Options">OPT</button>
        <button class="pi-icon-btn pi-mut-hud-btn" id="btnHudMutations" title="Mutations">MUT</button>
      </div>
    </div>

    <div id="challengeHud" class="hidden">
      <div class="pi-ch-title" id="chTitle">ALPHA DOMINANCE CLASH</div>
      <div class="pi-ch-bar"><div id="chBar" style="width:46%"></div></div>
      <button class="pi-ch-btn" id="btnChallengeClash">CLASH / ROAR!</button>
    </div>

    <div id="toastBar"></div>
    <button id="btnMutationPrompt" class="hidden">✦ MUTATION AVAILABLE</button>

    <div class="pi-wheel-panel hidden" id="packWheel">
      ${e.map(e=>`<button class="pi-wheel-btn" data-order="${e.id}">${e.short}</button>`).join(``)}
    </div>

    <div class="pi-wheel-panel hidden" id="callWheel">
      ${t.map(e=>`<button class="pi-wheel-btn" data-call="${e.id}">${e.label}</button>`).join(``)}
    </div>

    <div id="leftStick" class="pi-stick-zone">
      <div class="pi-stick-knob" id="leftKnob"></div>
      <span class="pi-stick-label">MOVE</span>
    </div>

    <div id="actionGrid">
      <button class="pi-act-btn primary" id="btnActAtk">ATK</button>
      <button class="pi-act-btn" id="btnActSpec">SPEC</button>
      <button class="pi-act-btn" id="btnActEat">EAT</button>
      <button class="pi-act-btn" id="btnActScent">SCENT</button>
      <button class="pi-act-btn" id="btnActCall">CALL</button>
      <button class="pi-act-btn" id="btnActRest">REST</button>
      <button class="pi-act-btn" id="btnActPack">RANK</button>
      <button class="pi-act-btn" id="btnActNest">NEST</button>
    </div>

    <div id="rightStick" class="pi-stick-zone">
      <div class="pi-stick-knob" id="rightKnob"></div>
      <span class="pi-stick-label">LOOK</span>
    </div>
  </div>

  <div id="modalRoot"></div>
`;var u3=document.getElementById(`gameCanvas`),d3=document.getElementById(`menuOverlay`),f3=document.getElementById(`hudLayer`),p3=document.getElementById(`modalRoot`),m3=document.getElementById(`toastBar`),h3=document.getElementById(`packWheel`),g3=document.getElementById(`callWheel`),_3=document.getElementById(`challengeHud`),v3=null;function y3(){let e=document.getElementById(`btnContinueLife`);c3.activeDino?(e.classList.remove(`hidden`),e.textContent=`CONTINUE ${c3.activeDino.speciesId.toUpperCase()} (Day ${Math.floor(c3.activeDino.daysSurvived||0)+1})`):e.classList.add(`hidden`)}function b3(){document.getElementById(`btnMutationPrompt`)?.classList.add(`hidden`),d3.classList.remove(`hidden`),f3.classList.add(`hidden`),h3.classList.add(`hidden`),g3.classList.add(`hidden`),y3()}function x3(){d3.classList.add(`hidden`),f3.classList.remove(`hidden`)}function S3(){p3.innerHTML=``}var $=new w4(u3,c3,{onToast:function(e){m3.textContent=e,m3.classList.add(`show`),clearTimeout(v3),v3=setTimeout(()=>m3.classList.remove(`show`),3200)},onHudUpdate:function(e){document.getElementById(`hudSpecies`).textContent=e.species.name,document.getElementById(`hudStage`).textContent=`${e.stage.label} • ${e.sizeMult.toFixed(2)}x • ${e.weightFormatted}`,document.getElementById(`barHp`).style.width=`${Math.max(0,Math.min(100,e.hp/Math.max(1,e.maxHp)*100))}%`,document.getElementById(`barStam`).style.width=`${Math.max(0,Math.min(100,e.stamina/Math.max(1,e.maxStamina)*100))}%`,document.getElementById(`barFood`).style.width=`${e.hunger}%`,document.getElementById(`barWater`).style.width=`${e.thirst}%`,document.getElementById(`barGrow`).style.width=`${e.stage.stagePct}%`;let t=document.getElementById(`rowOxygen`);if(t){let n=!!(e.headSubmerged||e.drowning);t.classList.toggle(`hidden`,!n),n&&(document.getElementById(`barOxygen`).style.width=`${Math.max(0,Math.min(100,e.oxygen??100))}%`)}let n=[];e.bleeding>0&&n.push(`<span class="pi-st-pill">BLEED ${e.bleeding}</span>`),e.sick&&n.push(`<span class="pi-st-pill">SICK</span>`),e.adrenal&&n.push(`<span class="pi-st-pill calm">ADRENAL SURGE</span>`);let r=document.getElementById(`btnMutationPrompt`);if(r){let t=e.mutationPending||0,n=!document.getElementById(`challengeHud`)?.classList.contains(`hidden`);r.classList.toggle(`hidden`,t<=0||n),r.textContent=t>1?`✦ MUTATION AVAILABLE ×`+t:`✦ MUTATION AVAILABLE`}document.getElementById(`btnHudMutations`)?.classList.toggle(`pi-mut-ready`,(e.mutationPending||0)>0),e.brokenLeg>0&&n.push(`<span class="pi-st-pill">LIMP ${e.brokenLeg}s</span>`),e.drowning&&n.push(`<span class="pi-st-pill">DROWNING!</span>`),e.resting&&n.push(`<span class="pi-st-pill calm">RESTING</span>`),e.burrowed&&n.push(`<span class="pi-st-pill calm">HIDDEN</span>`),e.flying&&n.push(`<span class="pi-st-pill sky">FLY ${e.altitude}m</span>`),e.inThermal&&n.push(`<span class="pi-st-pill calm">THERMAL ↑</span>`),e.submerged?n.push(`<span class="pi-st-pill sky">SUBMERGED</span>`):e.swimming&&n.push(`<span class="pi-st-pill sky">SWIM</span>`),e.constricting&&n.push(`<span class="pi-st-pill">CONSTRICT</span>`),e.tucked&&n.push(`<span class="pi-st-pill calm">TUCKED -60%</span>`),e.scentActive&&n.push(`<span class="pi-st-pill scent">SCENT</span>`),e.herd.strayed&&n.push(`<span class="pi-st-pill">STRAYED</span>`),document.getElementById(`statusPills`).innerHTML=n.join(``);let i=document.getElementById(`compassPanel`);i.style.display=c3.options.showCompass?``:`none`;let a=(-e.camYaw*180/Math.PI%360+360)%360,o=Math.round(a/45)%8;document.getElementById(`compassCenter`).textContent=w3[o],document.getElementById(`compassLeft`).textContent=w3[(o+6)%8],document.getElementById(`compassRight`).textContent=w3[(o+2)%8];let s=String(Math.floor(e.timeOfDay)).padStart(2,`0`),c=String(Math.floor(e.timeOfDay%1*60)).padStart(2,`0`),l=e.weather.charAt(0).toUpperCase()+e.weather.slice(1);if(document.getElementById(`hudBiomeTime`).textContent=`${h[e.biome]||e.biome} • ${s}:${c} • ${l}`,document.getElementById(`hudRank`).textContent=e.herd.isPlayerAlpha?`★ ALPHA`:e.herd.playerRank,document.getElementById(`hudStanding`).textContent=`Stand ${e.herd.standing}`,document.getElementById(`barStanding`).style.width=`${Math.min(100,e.herd.standing)}%`,e.herd.isPlayerAlpha)document.getElementById(`hudAlphaLine`).textContent=`${e.herdLabel||`Pack`}: ${e.herd.memberCount} • ${e.herd.currentOrder}`;else{let t=e.herd.alphaDist==null?``:` (${e.herd.alphaDist}m)`;document.getElementById(`hudAlphaLine`).textContent=`Alpha: ${e.herd.alphaName}${t}`}let u=document.getElementById(`btnActPack`);u.classList.remove(`alpha-ready`,`active`),e.herd.isPlayerAlpha?(u.textContent=`PACK`,u.classList.add(`active`)):e.herd.canChallenge?(u.textContent=`DUEL!`,u.classList.add(`alpha-ready`)):u.textContent=`RANK`;let d=document.getElementById(`btnActAtk`),f=document.getElementById(`btnActSpec`),p=document.getElementById(`btnActRest`);e.species.canFly?(d.textContent=e.flying?`SWOOP`:`ATK`,f.textContent=e.flying?`FLAP`:`FLY`,f.classList.toggle(`flight-btn`,!0),p.textContent=e.flying?`LAND`:`REST`):(d.textContent=`ATK`,f.textContent=`SPEC`,f.classList.remove(`flight-btn`),p.textContent=`REST`),document.getElementById(`btnActScent`).classList.toggle(`active`,e.scentActive),p.classList.toggle(`active`,e.resting&&!e.flying),e.herd.activeChallenge?(_3.classList.remove(`hidden`),document.getElementById(`chTitle`).textContent=`${e.herd.activeChallenge.contestName.toUpperCase()} vs ${e.herd.activeChallenge.rivalName} (${Math.ceil(e.herd.activeChallenge.timer)}s)`,document.getElementById(`chBar`).style.width=`${Math.round(e.herd.activeChallenge.dominance)}%`):_3.classList.add(`hidden`),e.herd.activeChallenge&&document.getElementById(`btnMutationPrompt`)?.classList.add(`hidden`)},onDeath:e=>{f3.classList.add(`hidden`),r3(p3,e,{onHatchNew:()=>{S3(),T3()},onMainMenu:()=>{S3(),b3()}})}});E(),window.addEventListener(`resize`,E),window.addEventListener(`orientationchange`,()=>setTimeout(E,80)),function(e){return w.add(e),()=>w.delete(e)}(e=>{$.resize(e.effectiveWidth,e.effectiveHeight)});var C3=T();$.resize(C3.effectiveWidth,C3.effectiveHeight),y3();var w3=[`N`,`NE`,`E`,`SE`,`S`,`SW`,`W`,`NW`];function T3(){D().catch(()=>{}),E4(p3,{onHatch:e=>{S3(),$.startNewLife(e),x3()},onClose:S3})}function E3(){let e=$.getMutationSummary();e&&s3(p3,e,{onClose:()=>{document.getElementById(`btnHudStatus`).click()},onOpenPicker:()=>e6()})}function e6(e=null){let t=$.openMutationPicker();t?o3(p3,t,{view:e,onChoose:(e,t)=>{$.chooseMutation(e),$.getCurrentMutationOffer()?e6(t):($.closeMutationPicker(),S3())},onClose:()=>{$.saveCurrentLife(),$.closeMutationPicker(),S3()}}):E3()}function t6(e,t,n){let r=null,i=0,a=0;e.addEventListener(`pointerdown`,t=>{t.stopPropagation(),r=t.pointerId,e.setPointerCapture(t.pointerId);let n=e.getBoundingClientRect();i=n.left+n.width/2,a=n.top+n.height/2}),e.addEventListener(`pointermove`,e=>{if(e.pointerId!==r)return;let o=O(e.clientX-i,e.clientY-a),s=Math.hypot(o.dx,o.dy),c=Math.min(36,s),l=s>.1?o.dx/s*(c/36):0,u=s>.1?o.dy/s*(c/36):0;t.style.transform=`translate(${l*36}px, ${u*36}px)`,n(l,-u)});let o=e=>{e.pointerId===r&&(r=null,t.style.transform=`translate(0px, 0px)`,n(0,0))};e.addEventListener(`pointerup`,o),e.addEventListener(`pointercancel`,o)}document.getElementById(`btnNewLife`).addEventListener(`click`,T3),document.getElementById(`btnContinueLife`).addEventListener(`click`,()=>{D().catch(()=>{}),$.continueSavedLife()&&x3()}),document.getElementById(`btnLegacy`).addEventListener(`click`,()=>{e3(p3,c3.legacy,{onClose:S3})}),document.getElementById(`btnMenuOptions`).addEventListener(`click`,()=>{t3(p3,c3.options,{onChange:e=>{b(c3,e),$.applyOptions(e)},onClose:S3})}),document.getElementById(`btnHudOpts`).addEventListener(`click`,()=>{t3(p3,c3.options,{onChange:e=>{b(c3,e),$.applyOptions(e)},onClose:S3})}),document.getElementById(`btnMutationPrompt`).addEventListener(`click`,()=>e6()),document.getElementById(`btnHudMutations`).addEventListener(`click`,()=>{E3()}),document.getElementById(`btnHudStatus`).addEventListener(`click`,()=>{let e=$.getDebugSnapshot();e.player&&(e.player.mutationPending=$.player?.mut?.pending?.length||0,n3(p3,e,{onMutations:E3,onChallenge:()=>$.startAlphaChallenge(),onBuildNest:()=>$.buildNest(),onRestQuit:()=>{$.restAndQuitToMenu(),b3()},onClose:S3}))}),document.getElementById(`btnActAtk`).addEventListener(`click`,()=>$.triggerAttack()),document.getElementById(`btnActSpec`).addEventListener(`click`,()=>$.triggerSpecial()),document.getElementById(`btnActEat`).addEventListener(`click`,()=>$.triggerEatOrDrink()),document.getElementById(`btnActScent`).addEventListener(`click`,()=>$.toggleScent()),document.getElementById(`btnActRest`).addEventListener(`click`,()=>{$.player&&$.player.flying?$.triggerLand():$.toggleRest()}),document.getElementById(`btnActNest`).addEventListener(`click`,()=>$.buildNest()),document.getElementById(`btnChallengeClash`).addEventListener(`click`,()=>$.performChallengeClash(18)),document.getElementById(`btnActCall`).addEventListener(`click`,()=>{h3.classList.add(`hidden`),g3.classList.toggle(`hidden`)}),document.getElementById(`btnActPack`).addEventListener(`click`,()=>{g3.classList.add(`hidden`),$.herd.isPlayerAlpha?h3.classList.toggle(`hidden`):$.canChallengeAlpha()?$.startAlphaChallenge():document.getElementById(`btnHudStatus`).click()}),h3.querySelectorAll(`[data-order]`).forEach(e=>{e.addEventListener(`click`,()=>{$.setPackOrder(e.dataset.order),h3.querySelectorAll(`[data-order]`).forEach(t=>t.classList.toggle(`selected`,t===e)),h3.classList.add(`hidden`)})}),g3.querySelectorAll(`[data-call]`).forEach(e=>{e.addEventListener(`click`,()=>{$.triggerCall(e.dataset.call),g3.classList.add(`hidden`)})}),t6(document.getElementById(`leftStick`),document.getElementById(`leftKnob`),(e,t)=>{$.input.moveX=e,$.input.moveY=t}),t6(document.getElementById(`rightStick`),document.getElementById(`rightKnob`),(e,t)=>{$.input.camX=e,$.input.camY=-t});var n6=null,r6=0,i6=0;u3.addEventListener(`pointerdown`,e=>{$.mode===`playing`&&(n6=e.pointerId,r6=e.clientX,i6=e.clientY)}),u3.addEventListener(`pointermove`,e=>{if(e.pointerId!==n6)return;let t=O(e.clientX-r6,e.clientY-i6);r6=e.clientX,i6=e.clientY,$.orbitCameraByDrag(t.dx,t.dy)}),window.addEventListener(`pointerup`,e=>{e.pointerId===n6&&(n6=null)}),window.addEventListener(`keydown`,e=>{$.mutationPickerOpen?e.code===`Escape`?(e.preventDefault(),$.closeMutationPicker(),S3()):[`Digit1`,`Digit2`,`Digit3`].includes(e.code)&&!e.repeat&&(e.preventDefault(),document.querySelectorAll(`#mutationPicker [data-mut]`)[Number(e.code.slice(-1))-1]?.click()):($.input.keys.add(e.code),$.mode===`playing`&&(e.code===`KeyF`?$.triggerAttack():e.code===`Space`?(e.preventDefault(),$.triggerSpecial()):e.code===`KeyE`?$.triggerEatOrDrink():e.code===`KeyG`?$.toggleDragCarcass():e.code===`KeyQ`?$.toggleScent():e.code===`KeyR`?$.toggleRest():e.code===`KeyN`?$.buildNest():e.code===`KeyC`?$.startAlphaChallenge():e.code===`Digit1`?$.triggerCall(`BROADCAST`):e.code===`Digit2`?$.triggerCall(`FRIENDLY`):e.code===`Digit3`?$.triggerCall(`THREATEN`):e.code===`Digit4`?$.triggerCall(`HELP`):(e.code===`KeyP`||e.code===`Tab`)&&(e.preventDefault(),$.herd.isPlayerAlpha&&h3.classList.toggle(`hidden`))))}),window.addEventListener(`keyup`,e=>{$.input.keys.delete(e.code)}),window.__primalIsle={engine:$,saveState:c3,showMenu:b3,showHud:x3,openSpeciesSelect:T3,clearModal:S3,getSnapshot:()=>$.getDebugSnapshot()};