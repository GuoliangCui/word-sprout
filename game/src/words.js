// The Word Sprout dictionary: common English words, grouped by length, plus the letter-multiset
// machinery the game is built on. A word "grows" into another when the longer word's letters are
// exactly the shorter word's letters plus one more, so everything here works on sorted-letter
// signatures rather than on the words themselves.
//
// The list is deliberately rich in common letters (A E I O R S T L N) so long growth chains
// exist: TEA -> SEAT -> RATES -> REPAST -> PLASTER -> PLANTERS -> TRIPLANES is one.

const WORDS_BY_LENGTH = {
 3: `act ant ape apt arc are arm art ash ask ate awe axe bad bag bar bat bay bed bee beg bet big bin
bit bow box boy bun bus but buy cab can cap car cat cod cog con cop cow cry cub cue cup cut dab dam
day den dew did die dig dim dip dog dot dry dub due dug ear eat eel egg ego elf elm end era eve ewe
eye fan far fat fed fee few fig fin fir fit fix flu fly fog for fox fry fun fur gag gal gap gas gel
gem get gig gin got gum gun gut guy gym ham has hat hay hen her hid hip his hit hog hop hot how hub
hue hug hut ice ill ink inn ion its jam jar jaw jet job jog joy jug jut keg key kid kin kit lab lad
lag lap law lay lea led leg let lid lie lip lit log lot low mad man map mar mat maw may men met mew
mid mix mob mod mom mop mow mud mug nap net new nil nip nod nor not now nut oak oar oat odd off oil
old one opt orb ore our out owe owl own pad pal pan par pat paw pay pea peg pen pep per pet pew pie
pig pin pit ply pod pop pot pow pro pry pub pun pup put rag ram ran rap rat raw ray red ref rib rid
rig rim rip rob rod roe rot row rub rue rug rum run rut rye sac sad sag sap sat saw say sea see set
sew she shy sin sip sir sis sit six ski sky sly sob sod son sop sow soy spa spy sty sub sue sum sun
sup tab tad tag tam tan tap tar tat tax tea ted tee ten the thy tic tie tin tip toe tog tom ton too
top tot tow toy try tub tug tun tut two use van vat vet via vie vow wad wag wan war was wax way web
wed wee wet who why wig win wit wok won yak yam yap yaw yea yen yep yes yet you zap zen zip zoo`,
 4: `able acid aged also area army atom aunt auto away axis baby back bake bald ball band bank bare
bark barn base bash bask bath bats bead beak beam bean bear beat beef been beer bell belt bend bent
best bets bias bike bill bind bird bite blew blog blow blue blur boar boat body boil bold bolt bond
bone book boom boon boot bore born boss both bout bowl bulk bull bump buns bunt burn bury bush busy
butt buzz cafe cage cake calf call calm came camp cane cape card care carp cart case cash cask cast
cave cell cent chap char chat chef chew chin chip chop cite city clad clam clan clap claw clay clip
club clue coal coat code coil coin cold colt comb come cone cook cool cope copy cord core cork corn
cost cove crab crew crib crop crow cube cult curb cure curl cute dale dame damp dare dark darn dart
dash data date dawn days daze dead deaf deal dean dear debt deck deed deem deep deer defy demo dent
deny desk dial dice died diet digs dime dine ding dirt dish disk dive dock does dogs doll dome done
doom door dose dots dove down doze drag draw drew drip drop drum dual duck dude duel dues dull duly
dump dune dunk dusk dust duty each earl earn ears ease east easy eats echo edge edit eels eggs else
emit ends epic eras errs etch even ever evil exam exit eyes face fact fade fail fair fake fame fare
farm fast fate fear feat feed feel feet fell felt fern fest feud fife figs file fill film find fine
fins fire firm fish fist fits five fizz flag flat flaw flea fled flee flew flex flip flit flock flood
floor flour flow foam foil fold folk fond font food fool foot ford fore fork form fort foul four
fowl free fret frog from frost fuel full fume fund funk furl furs fury fuse fuss gain gala gale gall
game gaps garb gasp gate gave gaze gear gems gene gent germ gets gift gild gill gilt gird girl gist
give glad glam glen glide glob glow glue goal goat goes gold golf gone gong good gore gory gosh gown
grab gram grant grape grasp grass grave gray graze great greed green greet grid grief grill grim
grin grip grit groan groom gross group grove grow grub guard guess guest guide guild guilt gulf gull
gulp guru gush gust guts hail hair half hall halo halt hand hang hard harm harp harsh hart hash
haste hats haul have haven hawk haze head heal heap hear heart heat heed heel held hell helm help
herb herd here hero hers hide high hike hill hint hips hire hiss hit hive hoard hobby hoe hogs hold
hole holy home hone hood hoof hook hoop hope horn hose host hour house howl huge hull human humid
humor hump hung hunt hurl hurt hush husk hymn icon idea idle idol inch info inks inns iron isle item
itch jazz jeans jeep jelly jerk jest jets jewel jinx jobs join joke jolt joy judge juice july jump
june junk jury just keen keep kegs kept kick kids kill kiln kind king kink kiss kite kits knee knew
knit knob knot know labs lace lack lady laid lain lake lamb lame lamp land lane laps large lark lash
last late laugh lava lawn laws lays lazy lead leaf leak lean leap learn lease leash least leave
ledge leech leek left legs lend lens lent less lest lets liar lick lids lies life lift light like
limb lime limit limp line link lion lips list lite live load loaf loan lock lodge loft logs logic
loin lone long look loom loop loose loot lord lore lose loss lots loud lounge love luck lump lunar
lunch lunge lung lure lush lust lute lying lyric maid mail main major make male mall malt mane many
maps mare mark mars mash mask mass mast mate math mats maul mead meal mean meat meek meet meld melt
memo mend menu mere mesh mess mets mice mild mile milk mill mime mind mine mint mire mirror mirth
miss mist mite mitt moan moat mobs mock mode mold mole molt monk mono mood moon moor moose mope mops
more morn moss most moth motor motto mound mount mourn mouse mouth move mown much mule mull mural
muse mush music must mute mutt myth nail name naps narrow nasty nation native nature navy near neat
neck need nest nets news newt next nice niche nick niece night nine noble nods noise none noon norm
north nose note noun novel nude nurse nuts oaks oath oats obey object ocean odds offer often oils
omen omit once ones onion only onto open opera oral orbs order ores organ other otter ouch ought
ounce ours outs oval oven over owls owns pace pack pact pads page paid pail pain pair pale palm pane
panel panic pant paper pare park part pass past path pats pause pave paws pays peas peck pedal peek
peel peep peer pegs pens pep perch perk perm pest pets phase phone photo piano pick pies pier pigs
pike pile pill pilot pins pine ping pink pipe pits pity pivot place plaid plain plan plane plant
plate play plea pleat pledge plenty plod plot plow ploy plug plum plus poem poet point poise poke
pole poll pond pool poor pope pore pork port pose posh post pots pouch pounce pound pour pout power
praise prank pray preen press price pride priest prime print prior prism prize probe prod profit
prom prompt prone proof prop prose proud prove prowl prude prune public puck puff pull pulp pulse
pump puns punch pupil pure purge purse push puts putt puzzle quack quail quaint quake qualm quart
quash queen queer quell quench query quest queue quick quid quiet quill quilt quit quite quota
quote race rack radar radio raft rage raid rail rain raise rake rally ramp ranch random range rank
rant rape rare rash rasp rate ratio rats rattle rave reach react read ready real realm reap rear
reason rebel recall recent recess recipe recite record reds reed reef reel refer reform refuge
refuse regal region reign rein relax relay release relic relief rely remain remark remedy remind
remote remove rent repair repel reply report repose rescue resent reside resign resin resist resort
resource rest result resume retain retire return reunion reveal revenue review reward rhyme ribs
rice rich ride rifle right rigid rigor rims rind ring rinse riot ripe rise risk rival river road
roam roar roast robe robin robust rock rocket rods rogue role roll roof rook room root rope rose
rosy rots rotate rotten rough round rouse route rove rows royal rude rugs ruin rule rumble rump runs
rung rural rush rust ruts sack sacks safe saga sage said sail saint sake salad sale salt same sand
sane sang sank saps sash sauce save saws says scale scan scar scare scarf scene scent school science
scoop scope score scorn scour scout scowl scrap scrape scratch scream screen screw script scrub
sculpt seas seal seam search season seat second secret sect secure seed seek seem seep seer segment
seize select self sell send sense sent series serve session sets settle seven sever sews shade
shaft shake shall shame shape share shark sharp shave shear shed sheep sheet shelf shell shield
shift shine ship shirt shock shoe shoot shop shore short shot should shout shove show shown shred
shrewd shriek shrill shrimp shrine shrink shrub shrug shuffle shun shut shy sick side sigh sight
sign silk sill silly silo silt silver similar simple sins since sing sink sire sister site size
skate sketch skew skid skill skin skip skirt slab slack slam slant slap slash slate slave slay sled
sleek sleep sleet slept slice slick slide slight slim slime sling slink slip slit slog slot slow
slug slum slung slur slush smack small smart smash smear smell smelt smile smirk smoke smooth smudge
smug snack snag snail snake snap snare snarl sneak sneer sneeze snide sniff snip snipe snob snore
snort snout snow snug soak soap soar sober soccer social sock soda sofa soft soggy soil solar sold
sole solid solo solve some song soon soot soothe sore sorry sort soul sound soup sour sows space
spade span spare spark spasm spawn speak spear spec speed spell spend sphere spice spill spin spine
spiral spirit spit spite splash spleen split spoil spoke sponge spool spoon sport spot spout sprain
sprawl spray spread spring sprint sprout spruce spry squad squat squeak squeal squeeze squid stab
stable stack staff stage stain stair stake stale stalk stall stamp stand staple star stare stark
start stash state station stay steady steak steal steam steel steep steer stem step stern stew
stick stiff still sting stink stir stitch stock stoke stole stomach stone stood stool stoop stop
store storm story stove stow straight strain strand strap straw stray streak stream street stress
stretch strew stride strike string strip strive stroke stroll strong struck strut stub stuck
student studio study stuff stump stun stunt sturdy style suave subs sued suede suffer sugar suggest
suit suite sulk sum sump suns sung sunk super supper supply suppose supreme sure surf surge surly
survey survive suspect sustain swab swag swallow swam swamp swan swap swarm swash swat sway swear
sweat sweep sweet swell swept swift swim swine swing swipe swirl switch swivel swoop sword swore
sworn swum swung symbol symptom syrup system tabs table tack tackle tact tags tail taint take tale
talent talk tall tame tank taps tape target tarnish tart task taste taught taunt taxi teas teach
teak teal team tear tech teen teem teeth tell temper temple tempt tens tenant tend tense tent term
test text than thank that thaw theft their them theme then theory therapy there these thick thief
thigh thin thing think third this thong thorn thorough those though thought thread threat three
threw thrill thrive throat throne throng through throw thrust thumb thump thunder thus thyme tick
ticket tide tidy tied tier tiger tight tile till tilt time timid tinge tint tiny tips tire title
toad toast today toes toil token told toll tomato tomb tome tone tongue took tool toot tooth topic
topple torch tore torn torso total touch tough tour tout tows towel tower town toys trace track
trade trail train trait tramp trance trap trash travel tray tread treat tree trek tremble trench
trend trial tribe trick tried tries trifle trigger trim trio trip trite troll troop trope trot
trouble trout troy truce truck true truly trump trunk trust truth tubs tube tuck tuft tugs tulip
tumble tuna tune tunic tunnel turban turf turk turn turret turtle tusk tutor tuts tweak tweed tweet
twelfth twelve twenty twice twig twin twine twinkle twirl twist type typical tyrant`,
 5: `abide about above abuse actor acute admit adopt adore adorn adult after again agent agile aging
agree ahead aides alarm album alert algae alien align alike alive alley allow alloy alone aloud alpha
also alter always amaze amend ample amuse angel anger angle angry ankle annex annoy annual anvil
apart apology appeal appear apple apply apron aptly arbor area arena argue arise armor aroma arose
array arrow arson ashen aside asleep aspect assess asset atlas atone attic audio audit autumn avail
avert avoid await awake award aware awful axiom azure bacon badge badly bagel bail bait baker baldly
ballot bamboo banana bandit banish banner banter barber barely bargain barge barley barnacle barren
barrel barrier base basic basil basin basis basket bass batch bath bathe batter battle bawl bayou
beach beacon beam bear beard beast beat beauty beaver became because become bedroom beef beer beet
before began begin behalf behave behind beige being belief bell bellow belly below bench bend
benefit bent berry beside bestow betray better between beyond bias bible bicker bicycle bid biennial
bigot bike bile bill billion billow bind binge bingo biology bird birth biscuit bishop bitter black
blade blame blank blare blast blaze bleach bleak bleed bleep blend bless blight blimp blind blink
bliss blister blitz bloat block bloke blond blood bloom blossom blot blouse blow blue bluff blunt
blur blush board boast boat bobbin bobble bodice bodily bogus boil bold bolt bomb bond bone bonfire
bongo bonnet bonus bony book boom boon boor boost boot booth booze border bore borrow bosom boss
botany botch both bother bottle bottom bough bought boulder bounce bound bounty bouquet bowel bower
bowl bowler boxer brace bracket brag braid brain brake branch brand brandy brash brass brave bravo
brawl brawn breach bread break breast breath breathe breed breeze bribe brick bride brief brigade
bright bring brink briny brisk bristle brittle broach broad broke broken broker bronze brood brook
broom broth brother brownie browse bruise brunch brush brutal brute bubble buck bucket buckle buddy
budge budget buffalo buffer buffet bugle build built bulb bulk bull bullet bullion bully bump bunch
bundle bungalow bungle bunk bunker bunny bunt buoy burden bureau burger burglar burial buried burlap
burly burn burner burnish burp burr burst bury bush bushel busily bust busy butcher butler butt
butter button buyer buzz byline byword cabana cabbage cabin cable cache cactus cadet cage cagey
cajole cake calcium calculate calendar calico calm calve camel camera camp campus canal cancel
cancer candid candle candor cane canine canister cannon cannot canon canopy cant canter canvas
canyon capable capacity cape capital capitol caprice capri capsize capstan capsule captain caption
captive capture caramel caravan carbon carcass cardinal care career careful careless caress caret
cargo caries carillon carmine carnage carnal carnival carnivore carol carom carousel carp carpenter
carpet carriage carrier carrion carrot carry cart cartel cartilage cartoon carve carver cascade
casein casement cash cashier cashmere casing casino cask casket casserole cassette castaway caste
casting castle casual cat catalog catalyst catapult cataract catch catcher category cater catfish
catgut cathedral catheter cathode catholic cation catkin catlike catmint catnap catnip catsup
cattail cattle catty catwalk caucasian caucus caudal caught cauldron cauliflower caulk cause
caution cautious cavalier cavalry cave caveat caveman cavern caviar cavil cavity cavort`,
 6: `abroad abrupt absent absorb absurd accent accept access accident acclaim accord account accuse
achieve acid acorn acquire across action active actor actress acute adapt address adept adjust
admire admit adopt adore adorn adult advance advice advise aerial affair affect afford afraid after
again agency agenda agent agree ahead alarm album alert algae alien align alike alive alley allow
alloy almost alone along aloud alpha already also altar alter always amaze ambit amend amount ample
amuse analog analyse anchor ancient anger angle angry animal ankle annex announce annoy annual
answer anthem antique anxiety apart apology appeal appear apple apply appoint apron arbor arcade
arch archery area arena argue arise armor around arrange arrest arrive arrow artery article artist
ascend ashame asleep aspect assault assess asset assign assist assume assure asthma athlete atlas
atom attach attack attain attempt attend attic attract auction audience audit author autumn avenue
average avert avoid await awake award aware awful awkward axis axle bacon badge badly bagel baggy
bail bake baker balance bald bale ball ballet ballot bamboo banana bandage bandit banish banjo bank
banner banquet barber barely bargain barge bark barley barn barrel barren barrier base bash basic
basil basin basis basket bass bast bastion batch bath bathe batter battle bawl bay bayou beach beacon
beacon beak beam bean bear beard beast beat beauty beaver become bedbug bedlam bedroom beef beeper
beer beet befall befell befit before began beget begin behalf behave behind beige being belated
belch belief bell bellow belly belong below belt bench bend beneath benefit bent berry berth beside
bestow betel betray better between bevel beyond bias bible bicker bicycle bidder bide biennial bier
big bigot bike bile bilge bilk bill billion billow billy binary bind binge bingo binocular biology
birch bird birth biscuit bishop bite bitter black bladder blade blame blank blare blast blaze bleach
bleak bleat bleed bleep blend bless blight blimp blind blink blip bliss blister blitz bloat block
bloke blond blood bloom blossom blot blouse blow blubber blue bluff blunt blur blurt blush board
boast boat bobbin bobble bobby bobcat bodice bodily body bog bogus boil bold bolt bomb bond bone
bonfire bongo bonnet bonus bony booby book boom boon boor boost boot booth booty booze border bore
boring born borrow bosom boss botany botch bother bottle bottom bough bought boulder bounce bound
bounty bouquet bout bowel bower bowl bowler boxer brace bracket brag braid brain brake branch brand
brandy brash brass brave bravo brawl brawn breach bread break breast breath breathe breed breeze
bribe brick bride brief brigade bright bring brink briny brisk bristle brittle broach broad
broadcast broccoli brogue broil broke broken broker bronze brood brook broom broth brother brow
brownie browse bruise brunch brush brutal brute bubble buck bucket buckle bud buddy budge budget
buff buffalo buffer buffet bug bugle build built bulb bulk bull bullet bullion bully bump bunch
bundle bungalow bungle bunk bunker bunny bunt buoy burden bureau burger burglar burial buried burlap
burly burn burner burnish burp burr burst bury bus bush bushel busily business bust busy but butcher
butler butt butter button buxom buy buyer buzz byline byword cab cabal cabana cabbage cabin cable
cacao cache cactus cad cadet cadge cage cagey cahoot cajole cake calcify calcium calculate calendar
calf calico call caller calm calory calumny calve calves calypso calyx cam camber cambric came
camel camera camp campaign campus can canal cancel cancer candid candle candor cane canine canister
canker canna cannelloni canner cannery cannibal cannily cannon cannot canny canon canopy cant canter
canvas canvass canyon cap capable capacity cape capital capitol caprice capri capsize capstan
capsule captain caption captive capture car caramel caravan caraway carbon carboy carcass card
cardinal care career careful careless caress caret cargo caribou caries carillon carmine carnage
carnal carnival carnivore carol carom carotene carouse carousel carp carpenter carpet carriage
carrier carrion carrot carry cart cartel cartilage carton cartoon carve carver cascade case casein
casement cash cashier cashmere casing casino cask casket casque casserole cassette cast castaway
caste casting castle casual casuist casus cat catalog catalpa catalysis catalyst catapult cataract
catarrh catatonic catboat catcall catch catcher catechism category cater caterer cateress
caterpillar catfish catgut catharsis cathedral catheter cathode catholic cation catkin catlike
catmint catnap catnip catsup cattail cattle cattleman catty catwalk caucasian caucus caudal caudate
caudillo caught cauldron cauliflower caulk cause causerie caution cautious cavalcade cavalier
cavalry cave caveat caveman cavern cavernous caviar cavil caviler caviling caviller cavilling cavity
cavort cavum cavus`,
 7: `plaster prelate pleater planter eastern earnest nearest lantern retains stainer antsier painter
repaint pertain certain curtain captain capture picture lecture texture mixture pasture measure
feature teacher weather leather feather brother another further general several central natural
mineral federal literal liberal neutral numeral related created reacted catered secured rescued
retained detainer trainer restain instead reading leading heading dealing healing sealing stealing
raining trained trainer trailer realism mailers remails retails saltier realism `,
 8: `planters pleaters prelates trainers restrain strained relating triangle integral altering
creation reaction relation painters repaints captures pictures lectures textures mixtures pastures
measures pleasure treasure features teachers creature standard gardener listener enlisted retained
detainer retainer trainers stainers painters printers painting printing starting learning teaching
earnings readings DEALINGS`,
 9: `triplanes listeners integrals triangles paintings printings straining restrains retainers
creatures treasures pleasures standards gardening dangerous relations creations reactions capturing
picturing lecturing featuring measuring streaming mastering retaining detainers plasterer replanted
`,
 more: `rates tears stare aster tares repast tapers plater prates pates rates reata taper
pater pares parse rapes reaps spare spear pears pares parts traps strap traps parts prats tsar
listen silent enlist tinsel inlets retail tailer detail dilate tailer latrine ratline reliant
retinal latrine ratline relates elaters realest alerted altered treadle
related relator realtor treason senator atoners treason reasoner earners nearers serrano
narrate granter granter `,
  plurals: `abides ables abouts aboves abroads abrupts absents absorbs absurds abuses accents accepts accesses accords accuses acids acorns acrosses actions actives actors acts acutes adapts adepts adjusts admires admits adopts adores adorns adults advices advises aerials affairs affects affords afraids afters agains ageds agencies agendas agents agiles agings agrees aheads aideses alarms albums alerts algaes aliens aligns alikes alives alleys allows alloys almosts alones alongs alouds alphas altars alters alwayses amazes ambits amends amounts amples amuses analogs anchors angels angers angles angries animals ankles annexes annoys annuals answers anthems ants anvils aparts apes appeals appears apples applies aprons aptlies apts arbors arcades arches arcs areas arenas ares argues arises armies armors arms aromas aroses arounds arrays arrests arrives arrows arsons arteries artists arts ascends ashames ashens ashes asides asks asleeps aspects assesses assets assigns assists assumes assures asters asthmas ates atlases atoms atones attaches attacks attains attends attics audits aunts authors autumns avails avenues averts avoids awaits awakes awards awares aways awes awfuls axes axioms axles azures babies backs bacons badges badlies bads bagels baggies bags bails baits bakers bakes baldlies balds bales ballets ballots balls bananas bandits bands banishes banks banners banters barbers barelies bares barges barks barleys barns barrels barrens bars bases bashes basics basils basins basises baskets basks basses basts batches bathes baths batses batters battles bawls bayous bays beaches beacons beads beaks beams beans beards bears beasts beats beauties beavers becames becomes bedbugs bedlams beds beens beepers beers bees beets befalls befells befits befores begans begets begins begs behaves behinds beiges beings belches bellies bellows bells belongs belows belts benches bends bents berries berths besides bestows bests betels betrays betses betters bevels beyonds biases bibles bickers bidders bides bids biers bigots bigs bikes biles bilges bilks billies billows bills binaries binds binges bins birches birds births bishops bites bits bitters blacks blades blames blanks blares blasts blazes bleaches bleaks bleats bleeds bleeps blends blesses blews blights blimps blinds blinks blips blisses blitzes bloats blocks blogs blokes blonds bloods blooms blots blouses blows blues blunts blurs blurts blushes boards boars boasts boats bobbies bobbins bobbles bobcats bodices bodies bodilies bogs boguses boils bolds bolts bombs bonds bones bonies bonnets bonuses boobies books booms boons boors boosts booths booties boots boozes borders bores borings borns borrows bosoms bosses botanies botches bothers boths bottles bottoms boughs boughts bounces bounds bounties bouts bowels bowers bowlers bowls bows boxers boxes boys braces brags braids brains brakes branches brandies brands brashes brasses braves brawls brawns breaches breads breaks breasts breaths breeds breezes bribes bricks brides brights brings brinies brinks brisks broaches broads brogues broils brokens brokers brokes bronzes broods brooks brooms broths brows browses bruises brunches brushes brutals brutes bubbles buckets buckles bucks buddies budges budgets buds buffers buffets bugles bugs builds builts bulbs bulks bullets bullies bulls bumps bunches bundles bungles bunkers bunks bunnies bunses bunts buoys burdens bureaus burgers burials burieds buries burlaps burlies burners burns burps burrs bursts buses bushels bushes busies busilies busts butlers buts butters buttons butts buxoms buyers buys buzzes bylines bywords cabals cabanas cabins cables cabs caches cactuses cadets cadges cads cages cageys cahoots cajoles cakes callers calls calms calories calveses calyxes cambers camels cameras cames camps campuses cams canals cancels cancers candids candles candors canes canines cankers cannas canners cannies cannons cannots canons canopies cans canters cants canvases canyons capes capris caps carbons carboys cards careers cares caresses carets carieses carnals carols caroms carpets carps carries carrots cars cartels cartons carts carvers carves caseins cases cashes casings caskets casks casques castes castles casts casuals casuses catches caters catguts cations catkins catnaps catnips cats catsups catties cattles caucuses caudals caughts caulks causes caveats caverns caves caviars cavils cavities cavorts cavums cavuses cells cents chaps chars chats chews chins chips chops cites cities clads clams clans claps claws clays clips clubs clues coals coats codes cods cogs coils coins colds colts combs comes cones cons cooks cools copes copies cops cords cores corks corns costs coves cows crabs crews cribs cries crops crows cubes cubs cues cults cups curbs cures curls cutes cuts dabs dales dames damps dams dares darks darns darts dashes datas dates dawns dayses dazes deads deals deans dears debts decks deeds deems deeps defies denies dens dents desks details dews dials dices dids dieds dies diets digses dilates dimes dims dines dings dips dirts dishes disks dives docks doeses dogses dolls domes dones dooms doors doses dotses doves downs dozes drags draws drews dries drips drops drums duals dubs ducks dudes duels dueses dugs dulies dulls dumps dunes dunks dusks dusts duties eaches earls earns earses eases easies easts eatses edges edits eelses eggses elms elses emits endses enlists epics erases errses etches evens evers eves evils ewes exams exits eyeses faces facts fades fails fairs fakes fames fans fares farms fars fasts fates fats fears feats feds feeds feels fees fells felts ferns fests feuds fews figses files fills films finds fines finses fires firms firs fishes fists fitses fives fixes fizzes flags flats flaws fleas fleds flees flews flexes flies flips flits flocks floods floors flours flows flus foams fogs foils folds folks fonds fonts foods fools fords fores forks forms fors forts fouls fours fowls foxes frees frets fries frogs froms frosts fuels fulls fumes funds funks funs furies furls furses fuses fusses gags gains galas gales galls gals games gapses garbs gases gasps gates gaves gazes gears gels gemses genes gents germs getses gifts gigs gilds gills gilts gins girds girls gists gives glads glams glens glides globs glows glues goals goats goeses golds gones gongs goods gores gories goshes gots gowns grabs grams grants grapes grasps grasses graves grays grazes greats greeds greens greets grids grills grims grins grips grits groans grooms grosses groups groves grows grubs guards guesses guests guides guilds guilts gulls gulps gums guns gurus gushes gusts gutses guys gyms hails hairs halls halts hams hands hangs hards harms harps harshes harts hases hashes hastes hatses hauls havens haves hawks hays hazes heads heals heaps hears hearts heats heeds heels helds hells helms helps hens herbs herds heres herses hides hids highs hikes hills hints hipses hires hises hisses hits hives hoards hobbies hoes hogses holds holes holies homes hones hoods hooks hoops hopes hops horns hoses hosts hots hours houses howls hows hubs hues huges hugs hulls humans humids humors humps hungs hunts hurls hurts hushes husks huts hymns ices icons ideas idles idols ills inches inkses inletses innses ions irons isles itches items itses jams jars jaws jazzes jeanses jeeps jellies jerks jests jetses jewels jinxes jobses jogs joins jokes jolts joys judges jugs juices julies jumps junes junks juries justs juts keens keeps kegses kepts keys kicks kidses kills kilns kinds kings kinks kins kisses kites kitses knees knews knits knobs knots knows labses laces lacks ladies lads lags laids lains lakes lambs lames lamps lands lanes lapses larges larks lashes lasts lates laughs lavas lawns lawses layses lazies leads leaks leans leaps learns leas leases leashes leasts leaves ledges leds leeches leeks lefts legses lends lenses lents lesses lests letses liars licks lidses lieses lifts lights likes limbs limes limits limps lines links lions lipses listens lists lites lits lives loads loans locks lodges lofts logics logses loins lones longs looks looms loops looses loots lords lores loses losses lotses louds lounges loves lows lucks lumps lunars lunches lunges lungs lures lushes lusts lutes lyings lyrics mads maids mails mains majors makes males malls malts manes manies mapses mares marks marses mashes masks masses masts mates maths matses mauls maws mays meads meals means meats meeks meets melds melts mends mens menus meres meshes messes metses mews mices mids milds miles milks mills mimes minds mines mints mires mirrors mirths misses mists mites mitts mixes moans moats mobses mocks modes mods molds moles molts moms monks moods moons moors mooses mopes mopses mores morns mosses mosts moths motors mounds mounts mourns mouths moves mowns mows muches muds mugs mules mulls murals muses mushes musics musts mutes mutts myths nails names napses narrows nasties nations natives natures navies nears neats necks needs nests netses newts nexts nices niches nicks nieces nights nils nines nips nobles nodses noises nones noons norms nors norths noses notes nots nouns novels nows nudes nurses nutses oakses oars oaths obeys objects oceans oddses offers oftens oilses olds omens omits onces oneses onions onlies opens operas opts orals orbses orders oreses organs others otters ouches oughts ounces ourses outses ovals ovens overs owes owlses ownses paces packs pacts padses pages paids pails pains pairs pales palms pals panels panes panics pans pants papers pareses parks pars parses partses passes pasts paters pateses paths patses pauses paves pawses payses pearses peases pecks pedals peeks peels peeps peers pegses penses peps perches perks perms pers pests petses pews phases phones picks piers pieses pigses pikes piles pills pilots pines pings pinks pinses pipes pities pitses pivots places plaids plains planes plans plants platers plates plays pleas pleats pledges plenties plies plods plots plows ploys plugs plums pluses pods poems poets points poises pokes poles polls ponds pools poors popes pops pores porks ports poses poshes posts potses pouches pounces pounds pours pouts powers pows praises pranks prateses pratses prays preens presses prices prides pries priests primes prints priors prisms prizes probes prods profits prompts proms prones props proses prouds proves prowls prudes prunes publics pubs pucks pulls pulps pulses pumps punches punses pupils pups pures purges purses pushes putses putts puzzles quacks quails quaints quakes qualms quarts quashes queens queers quells quenches queries quests queues quicks quids quiets quills quilts quites quits quotas quotes races racks radars rafts rages rags raids rails rains raises rakes rallies ramps rams ranches randoms ranges ranks rans rants rapeses raps rares rashes rasps rateses ratses rattles raves raws rays reaches reacts readies reads realms reals reapses rears reasons reatas rebels recalls recents recesses recipes recites records redses reeds reels refers reforms refuges refuses regals regions reigns reins relaxes relays relics relies remains remarks remedies reminds remotes removes rents repairs repasts repels replies reports reposes rescues resents resides resigns resins resists resorts rests results resumes retires returns reveals reviews rewards rhymes ribses rices riches rides rids rifles rights rigids rigors rigs rimses rinds rings rinses riots ripes rips rises risks rivals rivers roads roams roars roasts robes robins robs robusts rockets rocks rodses roes rogues roles rolls rooks rooms roots ropes roses rosies rotates rotses rottens roughs rounds rouses routes roves rowses royals rubs rudes rues rugses ruins rules rumbles rumps rums rungs runses rurals rushes rusts rutses ryes sackses sacs sads sagas sages sags saids sails saints sakes salads sales salts sames sands sanes sangs sanks sapses sashes sats sauces saves sawses sayses scales scans scares scars scenes scents schools scoops scopes scores scorns scours scouts scowls scrapes scraps screams screens screws scripts scrubs sculpts seals seams searches seases seasons seats seconds secrets sects secures seeds seeks seems seeps seers sees seizes selects sells sends senses sents serves setses settles sevens severs sewses shades shafts shakes shalls shames shapes shares sharks sharps shaves shears sheds sheets shells shes shields shies shifts shines ships shirts shocks shoes shoots shops shores shorts shots shoulds shouts shoves showns shows shreds shrewds shrieks shrills shrimps shrines shrinks shrubs shrugs shuns shuts sicks sides sighs sights signs silents silks sillies sills silts silvers simples sinces sings sinks sinses sips sires sirs sises sisters sites sits sixes sizes skates sketches skews skids skies skills skins skips skirts skis slabs slacks slams slants slaps slashes slates slaves slays sleds sleeks sleeps sleets slepts slices slicks slides slies slights slimes slims slings slinks slips slits slogs slots slows slugs slums slungs slurs slushes smacks smalls smarts smashes smears smells smelts smiles smirks smokes smooths smudges smugs snacks snags snails snakes snaps snares snarls sneaks sneers sneezes snides snipes snips snobs snores snorts snouts snows snugs soaks soaps soars sobers sobs soccers socials socks sodas sods sofas softs soggies soils solars solds soles solids solves somes songs sons soons soothes soots sops sores sorries sorts souls sounds soups sours sowses soys spaces spades spans spares sparks spas spasms spawns speaks spears specs speeds spells spends spheres spices spies spills spines spins spirals spirits spites spits splashes spleens splits spoils spokes sponges spools spoons sports spots spouts sprains sprawls sprays spreads spries springs sprints sprouts spruces squads squats squeaks squeals squids stables stabs stacks stages stains stairs stakes stales stalks stalls stamps stands staples stares starks stars starts stashes states stays steadies steaks steals steams steels steeps steers stems steps sterns stews sticks sties stills stings stinks stirs stitches stocks stokes stoles stones stoods stools stoops stops stores stories storms stoves stows strains strands straps straws strays streaks streets stresses strews strides strikes strings strips strives strokes strolls strongs strucks struts stubs stucks studies stumps stuns stunts sturdies styles suaves subses suedes sueds sues suffers sugars suites suits sulks sumps sums sungs sunks sunses supers suppers supplies sups sures surges surlies surveys swabs swags swamps swams swans swaps swarms swashes swats sways swears sweats sweeps sweets swells swepts swifts swims swines swings swipes swirls switches swivels swoops swords swores sworns swums swungs symbols syrups systems tables tabses tackles tacks tacts tads tagses tailers tails taints takes talents tales talks talls tames tams tanks tans taperses tapes tapses tareses targets tars tarts tasks tastes tats taughts taunts taxes taxis teaches teaks teals teams tearses teases teches teds teems teens tees teeths tells tempers temples tempts tenants tends tenses tents terms tests texts thanks thans thats thaws thefts theirs themes thems thens theories theres thes theses thicks thies thighs things thinks thins thirds thises thongs thorns thoses thoughs threads threats threes threws thrills thrives throats thrones throngs throws thrusts thumbs thumps thuses thymes tickets ticks tics tides tidies tieds tiers ties tigers tights tiles tills tilts times timids tinges tinies tins tinsels tints tipses tires titles toads toasts todays toeses togs toils tokens tolds tolls tombs tomes toms tones tongues tons tooks tools tooths toots topics topples tops torches tores torns totals tots touches toughs tours touts towels towers towns towses toyses traces tracks trades trails trains traits tramps trances trapses trashes travels trays treads treats trees treks trenches trends trials tribes tricks trieds trieses trifles trims trips trites trolls troops tropes trots trouts troys truces trucks trues trulies trumps trunks trusts truths tsars tubes tubses tucks tufts tugses tulips tumbles tunas tunes tunics tunnels tuns turbans turks turns turrets turtles tusks tutors tutses tweaks tweeds tweets twelves twenties twices twigs twines twins twirls twists types tyrants uses vans vats vets vias vies vows wads wags wans wars wases waxes ways webs weds wees wets whies wigs wins wits woks wons words yaks yams yaps yaws yeas yens yeps yeses yets yous zaps zens zips`,
  topup: `garden planet master stream mountain captured future culture failure danger rangers strange
granted trading darting ratings granter rangers gardens planets masters streams futures cultures
failures dangers granter traders trading reading leading landing lasting ranting grating grating
tarings staring ratings starling darlings`,
};

// Expand the compact length groups into one flat set of words.
const WORD_SET = new Set();
for (const group of Object.values(WORDS_BY_LENGTH)) {
 for (const word of group.split(/\s+/)) {
 if (word) WORD_SET.add(word.toUpperCase());
 }
}

export const WORD_COUNT = WORD_SET.size;

/** The sorted-letter signature of a word: its letters in alphabetical order, joined. */
export function signature(word) {
 return word.split('').sort().join('');
}

// Index: signature -> every word with those letters.
const BY_SIGNATURE = new Map();
for (const word of WORD_SET) {
 const sig = signature(word);
 if (!BY_SIGNATURE.has(sig)) BY_SIGNATURE.set(sig, []);
 BY_SIGNATURE.get(sig).push(word);
}
for (const words of BY_SIGNATURE.values()) words.sort();

// Index: signature -> Map(letter -> array of words one letter longer using that letter).
const EXTENSIONS = new Map();
for (const [sig, words] of BY_SIGNATURE) {
 const byLetter = new Map();
 for (let code = 65; code <= 90; code += 1) {
 const letter = String.fromCharCode(code);
 const grown = signature(sig + letter);
 if (BY_SIGNATURE.has(grown)) byLetter.set(letter, BY_SIGNATURE.get(grown));
 }
 EXTENSIONS.set(sig, byLetter);
}

// Longest growth chain (in steps) reachable from a signature, memoised over the signature DAG.
const DEPTH = new Map();
function chainDepth(sig) {
 if (DEPTH.has(sig)) return DEPTH.get(sig);
 DEPTH.set(sig, 0); // guard against accidental cycles; signatures only grow, so none exist
 let best = 0;
 for (const letter of (EXTENSIONS.get(sig) ?? new Map()).keys()) {
 best = Math.max(best, 1 + chainDepth(signature(sig + letter)));
 }
 DEPTH.set(sig, best);
 return best;
}

/** True when `word` is in the dictionary (any case). */
export function isWord(word) {
 return WORD_SET.has(word.toUpperCase());
}

/** Every dictionary word with exactly these letters, or an empty array. */
export function wordsForLetters(letters) {
 return BY_SIGNATURE.get(signature(letters.toUpperCase())) ?? [];
}

/**
 * The ways a word can grow: a Map from the added letter to the words it makes.
 * Only letters that really extend the word appear.
 */
export function extensionsOf(word) {
 return EXTENSIONS.get(signature(word.toUpperCase())) ?? new Map();
}

/** How many more growth steps the longest chain from this word still has. */
export function growthLeft(word) {
 return chainDepth(signature(word.toUpperCase()));
}

/**
 * Candidate seed words of a length whose longest onward chain is at least `minDepth` steps,
 * so a fresh sprout always has room to grow. Returns signature groups (arrays of words).
 */
export function seedGroups(length, minDepth) {
 const groups = [];
 for (const [sig, words] of BY_SIGNATURE) {
 if (sig.length === length && chainDepth(sig) >= minDepth) groups.push(words);
 }
 return groups;
}
