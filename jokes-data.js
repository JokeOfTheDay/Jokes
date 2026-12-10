const jokes = [
	{
		date: "2026-12-18",
		setup: "Out of jokes again!",
		punchline: ":(",
		explanation: "Sad."
	},
	{
		date: "2026-12-",
		setup: "",
		punchline: "",
		explanation: ""
	},
	{
		date: "2026-12-",
		setup: "",
		punchline: "",
		explanation: ""
	},
	{
		date: "2026-12-",
		setup: "",
		punchline: "",
		explanation: ""
	},
	{
		date: "2026-12-17",
		setup: "What's the best way to have a good day at work?",
		punchline: "Go home.",
		explanation: "The setup expects a tip for improving your workday, but the punchline says the best workday is the one where you're not at work at all."
	},
	{
		date: "2026-12-16",
		setup: "What's a Freudian slip?",
		punchline: "It's when you say one thing, but mean a mother.",
		explanation: "A Freudian slip is a verbal mistake that supposedly reveals a hidden thought, and Freud tied many of those thoughts to the mother. The joke swaps 'another' for 'a mother', which turns the slip into an example of itself."
	},
	{
		date: "2026-12-15",
		setup: "(multipart joke :p ) You're flying in a plane transporting 500 bricks. You throw a brick out the window. How many bricks are you left with?",
		punchline: "499",
		parts: [
			{ setup: "How do you get an elephant into a fridge?", punchline: "Open the door, put the elephant in, close the door." },
			{ setup: "How do you get a giraffe into a fridge?", punchline: "Open the door, take the elephant out, put the giraffe in, close the door." },
			{ setup: "The Lion King is throwing a birthday party. All animals are invited, but one animal never showed up, which one?", punchline: "The giraffe, he was still in the fridge." },
			{ setup: "An old lady needs to swim across a river infested with bloodthirsty crocodiles. She manages to swim across without getting killed. How come?", punchline: "The crocodiles were all at the Lion Kind's party." },
			{ setup: "But when she gets out of the water, she does end up getting killed. How come?", punchline: "She gets hit in the head by a falling brick." },
		],
		explanation: "A chain of riddles where every question tricks you into overthinking it. The brick question has nothing to do with the plane's cargo or the throw, so the answer is just 500 - 1 = 499. The later parts only work if you remember the earlier answers: the giraffe is still in the fridge, the crocodiles are at the party, and the brick from the first riddle ends up falling on the old lady."
	},
	{
		date: "2026-12-14",
		setup: "How come diarrhea is hereditary?",
		punchline: "Because it runs in your jeans.",
		explanation: "A pun on 'jeans' and 'genes'. Hereditary traits are passed down through your genes, and diarrhea 'runs' (flows quickly), so it 'runs in your jeans'."
	},
	{
		date: "2026-12-11",
		setup: "Why shouldn't you pour boiling water to unfreeze windows?",
		punchline: "Because water can really mess up your computer.",
		explanation: "A pun on 'windows' as the glass panes in your car or house and 'Windows' the operating system. The expected answer is about the glass cracking, but the punchline treats the windows as the computer software."
	},
	{
		date: "2026-12-10",
		setup: "Why did the Mexican take anti-anxiety medication?",
		punchline: "For Hispanic attacks.",
		explanation: "A pun on the word 'Hispanic', a term used to describe Spanish-speaking people like Mexicans, and 'his panic attacks' - what he needs the anti-anxiety medication for."
	},
	{
		date: "2026-12-09",
		setup: "What do you call a snake that's approximately 3.14 meters long?",
		punchline: "A Pi-thon.",
		explanation: "A play on words combining a python and the imaginary number Pi, which approximately equals 3.14."
	},
	{
		date: "2026-12-08",
		setup: "What kind of people have the best eyesight?",
		punchline: "Alcoholics. They don't need glasses, they drink straight from the bottle.",
		explanation: "A pun on 'eye-glasses' needed to see better and a 'glass to drink from'."
	},
	{
		date: "2026-12-07",
		setup: "Why won't you ever see an elephant hiding in a tree?",
		punchline: "Because they're very good at it.",
		explanation: " Instead of explaining why they can't hide, the punchline humorously suggests that you never see them because they're actually excellent at hiding."
	},
	{
		date: "2026-12-04",
		setup: "Where does MABE get all his dad jokes?",
		punchline: "From the dadabase.",
		explanation: "This is a pun on 'database'. Replacing 'data' with 'dad' creates 'dadabase', an imaginary place where an endless supply of dad jokes is stored and retrieved."
	},
	{
		date: "2026-12-03",
		setup: "How can you win hide-and-seek in the desert?",
		punchline: "With camelflage.",
		explanation: "'Camelflage' is a play on words with camel - typically found in deserts - and camouflage - which will help in playing hide-and-seek."
	},
	{
		date: "2026-12-02",
		setup: "Why should you never ask a genie to make you happy?",
		punchline: "Because you'll end up living in a cottage with 6 other dwarves.",
		explanation: "In Snow White, the dwarf named Happy lives in a cottage with six other dwarves. So 'make you Happy' is taken literally, turning you into one of the 7 dwarves."
	},
	{
		date: "2026-12-01",
		setup: "What gender is a doorbell?",
		punchline: "Male. It has a dingdong.",
		explanation: "'Dingdong' is the sound a doorbell makes, but it's also slang for male genitalia, implying the doorbell is male."
	},
	{
		date: "2026-11-30",
		setup: "What's worse than a box full of snakes?",
		punchline: "A box that's supposed to be full of snakes.",
		explanation: "If a box is supposed to be full of snakes but isn't, the snakes have escaped and could be anywhere, which is scarier than knowing where they are."
	},
	{
		date: "2026-11-27",
		setup: "What do you get when you rearrange the letters of postmen?",
		punchline: "Angry postmen.",
		explanation: "The pun is on 'letters' — not the letters in the word, but the mail a postman delivers. If you rearrange (mess up) the letters they're supposed to deliver, you'll get angry postmen."
	},
	{
		date: "2026-11-26",
		setup: "What key won't open any door?",
		punchline: "A turkey.",
		explanation: "'Turkey' ends in '-key', but a turkey is a bird, not an actual key, so it can't open any door."
	},
	{
		date: "2026-11-25",
		setup: "How many hands do tennis players have?",
		punchline: "4. Two normal hands and two backhands.",
		explanation: "A 'backhand' is a tennis stroke, but the joke treats it literally as an extra pair of hands, giving players four."
	},
	{
		date: "2026-11-24",
		setup: "What's the difference between kinky and perverted?",
		punchline: "Kinky is when you use a feather. Perverted is when you use a whole chicken.",
		explanation: "Both involve a feather, but using a single feather is mild (kinky) while using an entire chicken is excessive (perverted). It's about degree."
	},
	{
		date: "2026-11-23",
		setup: "How many therapistst does it take to change a lightbulb?",
		punchline: "One, but the lightbulb has to want to change.",
		explanation: "A spin on the classic lightbulb joke: therapists believe people can only change if they truly want to, so the lightbulb must want to change itself."
	},
	{
		date: "2026-11-20",
		setup: "Why are there no jokes about airplanes that fly 24/7?",
		punchline: "Because they never land.",
		explanation: "A joke needs to 'land' to be funny. Since these planes never land, the jokes never land either, so they don't exist."
	},
	{
		date: "2026-11-19",
		setup: "What's the difference between 'gray' and 'grey'?",
		punchline: "'Gray' is a color, while 'grey' is a colour.",
		explanation: "They're the same thing, but spelled in American English or British English, just like the words color and colour."
	},
	{
		date: "2026-11-17",
		setup: "What's invisible and smells like carrots?",
		punchline: "Rabbit farts.",
		explanation: "The joke uses absurdist humor - combining the invisible nature of farts with the idea that rabbits eat carrots."
	},
	{
		date: "2026-11-16",
		setup: "Which of the Muppets is slightly transparent?",
		punchline: "Kermit the Fog",
		explanation: "A play on words with Kermit the Frog and fog being slightly transparent."
	},
	{
		date: "2026-11-13",
		setup: "How did Darth Vader know what Luke got him for Christmas?",
		punchline: "He felt his presents.",
		explanation: "A pun on 'presence' and 'presents' — Darth Vader can sense someone's 'presence' through the Force, while 'presents' are Christmas gifts."
	},
	{
		date: "2026-11-12",
		setup: "Why shouldn't you try to fight a dinosaur?",
		punchline: "Because you'll probably get jurasskicked.",
		explanation: "A pun combining 'Jurassic' (the dinosaur era) with 'ass-kicked', meaning you'd be thoroughly beaten by the dinosaur."
	},
	{
		date: "2026-11-11",
		setup: "Why did the farmer become a musician after his failed harvest?",
		punchline: "Because he had a ton of sick beets.",
		explanation: "A pun on 'sick beats' (great music rhythms) and 'beets', the vegetable a farmer would grow."
	},
	{
		date: "2026-11-10",
		setup: "What do you call a reality TV show for really bad tennis players?",
		punchline: "Love Island.",
		explanation: "In tennis, 'love' means a score of zero, so bad players keep scoring 'love' — a pun on the dating show 'Love Island'."
	},
	{
		date: "2026-11-09",
		setup: "Why do French people eat snails?",
		punchline: "They don't like fast food.",
		explanation: "Snails are famously slow, the opposite of 'fast food', so the joke suggests the French prefer slow (snail) food."
	},
	{
		date: "2026-11-06",
		setup: "What do you call a parrot without wings?",
		punchline: "A walkie-talkie.",
		explanation: "A parrot can talk but, with no wings, it can only walk — making it a 'walkie-talkie', a pun on the handheld radio."
	},
	{
		date: "2026-11-05",
		setup: "What's the best kind of tree to fall out of?",
		punchline: "A short one.",
		explanation: "The joke sets up the reader thinking the type of tree influences how someone can fall out of it, but falling from a short tree means a lower drop and less chance of injury."
	},
	{
		date: "2026-11-04",
		setup: "Why do the workers at the tire changing company always go to bed early?",
		punchline: "Because their job is tiring work.",
		explanation: "A pun on 'tiring' (exhausting) and 'tire', the car part they change all day."
	},
	{
		date: "2026-11-03",
		setup: "Why did the man break up with his cross-eyed wife?",
		punchline: "She was seeing someone else on the side.",
		explanation: "A pun — being cross-eyed means literally looking to the side, while 'seeing someone on the side' means having an affair."
	},
	{
		date: "2026-11-02",
		setup: "What do you call two black birds that are stuck together?",
		punchline: "Velcrows.",
		explanation: "A pun combining 'Velcro' (the sticky fastener) with 'crows', the black birds stuck together."
	},
	{
		date: "2026-10-30",
		setup: "What happened to the woman who confused a glue stick for her lipstick?",
		punchline: "No idea, she won't say.",
		explanation: "Using glue instead of lipstick would glue her lips shut, so she literally can't say anything."
	},
	{
		date: "2026-10-29",
		setup: "What could be the most terrifying thing to find on the planet Mars?",
		punchline: "Microsoft Teams.",
		explanation: "A joke poking fun at Microsoft Teams — the implication being that even on a distant, lifeless planet, being stuck with Teams meetings would be the scariest discovery."
	},
	{
		date: "2026-10-28",
		setup: "Warning, the next punchline is 18+",
		punchline: "19",
		explanation: "A literal reading instead of the expected 'adults only' warning. '18+' means anything greater than 18, so the next number up is simply 19."
	},
	{
		date: "2026-10-27",
		setup: "What do you call a monkey in a mine field?",
		punchline: "A baboom.",
		explanation: "A pun on 'baboon' combined with 'boom' — the sound of an explosion a monkey would trigger in a mine field."
	},
	{
		date: "2026-10-26",
		setup: "Why is a great colleague returning from holiday better than a good joke?",
		punchline: "The joke makes you smile once. The colleague makes you smile all day.",
		explanation: "We missed Marie :)"
	},
	{
		date: "2026-10-20",
		setup: "What happened when a scientist tried to capture fog?",
		punchline: "He mist.",
		explanation: "A pun on 'mist' and 'missed'. Fog is made of mist, so trying to capture it would inevitably result in mist."
	},
	{
		date: "2026-10-19",
		setup: "What does a skeleton order at a bar?",
		punchline: "A beer and a mop.",
		explanation: "A skeleton has no body to hold liquid, so a mop is needed to clean up the beer that spills through."
	},
	{
		date: "2026-10-16",
		setup: "What has four wheels and flies?",
		punchline: "A garbage truck.",
		explanation: "A play on 'flies' — the insects attracted to garbage, not the action of flying."
	},
	{
		date: "2026-10-15",
		setup: "What do you call an elephant in a phone booth?",
		punchline: "Stuck.",
		explanation: "A literal joke — an elephant is too large to fit in a phone booth, leaving it stuck inside."
	},
	{
		date: "2026-10-14",
		setup: "How many apples grow on a tree?",
		punchline: "All of them.",
		explanation: "The question is not what the amount of apples is on a single tree, but rather how many apples grow on trees compared to apples growing on other plants."
	},
	{
		date: "2026-10-13",
		setup: "Why is justice best served cold?",
		punchline: "Otherwise it's just water.",
		explanation: "'Just ice' sounds like 'justice', so if it's warm, it's just water."
	},
	{
		date: "2026-10-12",
		setup: "How do you make holy water?",
		punchline: "You boil the hell out of it.",
		explanation: "Wordplay combining 'hell' and 'holy water' — boiling the hell out makes it holy."
	},
	{
		date: "2026-10-09",
		setup: "What kind of frog can jump higher than a house?",
		punchline: "All of them. Houses can't jump.",
		explanation: "The joke relies on literal logic. Frogs can jump, but houses cannot, so any frog can jump higher than a house."
	},
	{
		date: "2026-10-08",
		setup: "Why can't a T-Rex clap its hands?",
		punchline: "Because it's extinct.",
		explanation: "One would think a T-Rex can't clap his hands because of his short arms, but it's actually due to the fact that they're all dead."
	},
	{
		date: "2026-10-07",
		setup: "What kind of dog likes to take a bath?",
		punchline: "A shampoodle.",
		explanation: "A pun combining parts of 'shampoo', an item used while bathing, and the 'poodle' dog breed."
	},
	{
		date: "2026-10-06",
		setup: "Why was the tomato blushing?",
		punchline: "Because it saw the salad dressing.",
		explanation: "The tomato blushed because it caught the salad 'dressing' (undressing/changing), playing on the food 'salad dressing' versus 'dressing' as getting dressed."
	},
	{
		date: "2026-10-05",
		setup: "Why do bees never go to a hotel?",
		punchline: "Because they always stay at an Air Bee n Bee.",
		explanation: "It's a pun on 'Airbnb', swapping in 'Bee' to make 'Air Bee 'n Bee', a fitting bee-themed place for bees to stay instead of a hotel."
	},
	{
		date: "2026-10-02",
		setup: "Why are people often attracted to cult leaders?",
		punchline: "Because they have lots of sects appeal.",
		explanation: "The punchline plays on the phrase 'sex appeal' by replacing 'sex' with 'sects.' A cult is a sect, so the joke humorously suggests that cult leaders have lots of 'sects appeal.'"
	},
	{
		date: "2026-10-01",
		setup: "What happens when something hits you at high frequency?",
		punchline: "It hertz.",
		explanation: "The punchline plays on 'hurts' and 'hertz,' the unit used to measure frequency. Something hitting you would hurt, while something occurring at a high frequency happens at a high number of hertz."
	},
	{
		date: "2026-09-30",
		setup: "Why is the word 'dark' not spelled with a c?",
		punchline: "Because you can't c in the dark.",
		explanation: "The punchline plays on the letter 'C' sounding like the word 'see.' Since you can't 'see' in the dark, the joke humorously suggests that 'dark' shouldn't contain a C."
	},
	{
		date: "2026-09-29",
		setup: "How does NASA say they're sorry?",
		punchline: "They launch Apollo G.",
		explanation: "The punchline is a pun on the word 'apology.' 'Apollo G' sounds like 'apology,' while Apollo is also associated with NASA's famous Moon missions, combining the space theme with the idea of saying sorry."
	},
	{
		date: "2026-09-28",
		setup: "What do sea monsters eat?",
		punchline: "Fish 'n ships.",
		explanation: "The punchline is a play on 'fish and chips,' a familiar food, replacing 'chips' with 'ships' to fit the sea-monster theme. Sea monsters would naturally encounter ships, making 'fish 'n ships' a nautical twist on the phrase."
	},
	{
		date: "2026-09-25",
		setup: "Why aren't koalas considered to be bears?",
		punchline: "They don't have the koala-fications.",
		explanation: "The punchline is a pun on 'qualifications.' It suggests that koalas lack the necessary 'koala-fications' to officially qualify as bears, even though they are commonly mistaken for them."
	},
	{
		date: "2026-09-24",
		setup: "Why can't computers reproduce?",
		punchline: "Because there's no such thing as a fatherboard.",
		explanation: "The joke replaces 'motherboard' with the nonexistent 'fatherboard.' Since a computer has a motherboard but no fatherboard, the punchline humorously treats computer reproduction as though it requires both parents."
	},
	{
		date: "2026-09-23",
		setup: "Why do scuba divers fall backwards out of their boats?",
		punchline: "Because if they fell forward, they'd still be in the boat.",
		explanation: "The joke gives an intentionally obvious explanation for why divers fall backwards. Falling forward would simply leave them inside the boat, so falling backwards is the only direction that actually gets them into the water."
	},
	{
		date: "2026-09-22",
		setup: "How does NASA organize a party?",
		punchline: "They planet.",
		explanation: "The punchline plays on the word 'planet' sounding like 'plan it.' NASA is associated with space and planets, while 'plan it' means to organize or arrange something, such as a party."
	},
	{
		date: "2026-09-21",
		setup: "Why are mountains the funniest landscapes?",
		punchline: "Because they're hill areas.",
		explanation: "The punchline plays on 'hill areas,' which sounds like 'hilarious.' Mountains are full of hills, turning the landscape into a pun on something being funny."
	},
	{
		date: "2026-09-18",
		setup: "Why do pregnant people never go to a baby doctor for check-ups?",
		punchline: "They'd rather go to an adult doctor.",
		explanation: "The joke treats 'baby doctor' as though the doctor is still a baby himself, rather than a doctor who cares for pregnant people and babies. The punchline contrasts 'baby' with 'adult' for a deliberately literal interpretation."
	},
	{
		date: "2026-09-17",
		setup: "How many South Americans does it take to change a lightbulb?",
		punchline: "A Brazilian.",
		explanation: "The punchline plays on 'a Brazilian' sounding like the large number 'a brazillion' — an exaggerated way of saying an enormous number."
	},
	{
		date: "2026-09-16",
		setup: "What do you call a female snake?",
		punchline: "Misssssssss.",
		explanation: "The joke combines the title 'Miss' with the long hissing sound associated with snakes, stretching out the 's' to make it sound like a snake."
	},
	{
		date: "2026-09-15",
		setup: "What is a centipede's favorite Beatle song?",
		punchline: "I Want to Hold Your Hand, Hand, Hand, Hand, Hand, Hand, Hand, ...",
		explanation: "The joke references The Beatles' song 'I Want to Hold Your Hand' and repeats 'hand' because a centipede has many legs, humorously treating each leg as a hand."
	},
	{
		date: "2026-09-14",
		setup: "Why do birds fly south for the winter?",
		punchline: "Because it's too far to walk.",
		explanation: "Birds really do migrate south for the winter, but the joke pretends they choose to fly simply because walking such a long distance would be impractical."
	},
	{
		date: "2026-09-11",
		setup: "What kind of magic do cows believe in?",
		punchline: "MOODOO.",
		explanation: "The joke combines 'moo,' the sound a cow makes, with 'voodoo,' a type of magic, creating the pun 'MOODOO.'"
	},
	{
		date: "2026-09-10",
		setup: "What's the worst thing about autocorrect?",
		punchline: "Telling someone they can go duck themselves.",
		explanation: "The joke plays on autocorrect replacing the swear word 'f*ck' with 'duck', so you end up telling someone to 'go duck themselves' instead of the intended insult."
	},
	{
		date: "2026-09-09",
		setup: "How many PMs does it take to change a lightbulb?",
		punchline: "None. They'll just keep adding developers until it's fixed by itself.",
		explanation: "A common PM approach is to add more people to a late project, hoping the problem resolves itself instead of actually fixing the root cause."
	},
	{
		date: "2026-09-08",
		setup: "What does t-shirt stand for?",
		punchline: "Tyrannosaurus Shirt. Because of the arms.",
		explanation: "T-Rex is short for Tyrannosaurus Rex. T-Rexes famously have tiny, useless arms—just like the short sleeves of a t-shirt."
	},
	{
		date: "2026-09-07",
		setup: "How come the developer did not get any questions from project managers?",
		punchline: "The developer was on vacation.",
		explanation: "Developers on vacation are unreachable by definition. That's the only thing stopping a PM from bothering a developer."
	},
	{
		date: "2026-09-04",
		setup: "Why do cemeteries have fences?",
		punchline: "People are dying to get in.",
		explanation: "'Dying to get in' means both desperately wanting to enter and literally dying to become a cemetery resident."
	},
	{
		date: "2026-09-03",
		setup: "What did the ocean say to the beach?",
		punchline: "Nothing, it just waved.",
		explanation: "'Waved' sounds like 'waved hello' but the ocean literally makes waves. It can't speak, so it just waves."
	},
	{
		date: "2026-09-02",
		setup: "What's the difference between a business analyst and a bus driver?",
		punchline: "A bus driver actually feels bad when someone ends up underneath the bus.",
		explanation: "When someone ends up under the bus for a normal bus driver, it happens by accident and the driver will show remorse. Some business analysts don't even know the meaning of the word 'remorse'."
	},
	{
		date: "2026-09-01",
		setup: "Who did we miss the past three weeks at Sofico? (make sure your sound is on before clicking the button below!)",
		image: ["images/PAMA3.png", "images/PAMA.png"],
		punchline: "PAUL IS BACK!",
		explanation: "Paul is back from holidays so we've missed him (with everything we've been throwing at him...)"
	},
	{
		date: "2026-08-31",
		setup: "What's the fastest thing in the office?",
		punchline: "A functional analyst when he sees the chance to throw a developer under a bus.",
		explanation: "'Throwing someone under the bus' means blaming others for problems. The joke implies FAs are extremely quick to shift blame to developers. Or anyone else in their line-of-sight. Or just anyone else they can think of."
	},
	{
		date: "2026-08-28",
		setup: "What do you call a sad coffee?",
		punchline: "A depresso.",
		explanation: "This is a play on the word 'depresso' which sounds like 'depressed' and is also a type of coffee drink (espresso)."
	},
	{
		date: "2026-08-27",
		setup: "Why did the man try to buy a boat?",
		punchline: "Because it was for sail.",
		explanation: "'For sail' sounds like 'for sale' when spoken aloud, creating a pun about boats being sold."
	},
	{
		date: "2026-08-26",
		setup: "Why do dwarves have a bad sense of humor?",
		punchline: "The jokes go over their head.",
		explanation: "This is a double meaning joke - jokes that are hard to understand 'go over someone's head', and because dwarves are short, jokes would literally go over their heads."
	},
	{
		date: "2026-08-25",
		setup: "Why did the carpenter build the roof for free?",
		punchline: "It was on the house.",
		explanation: "'On the house' is an idiom meaning something is free, but it's also a literal description of where a roof is located - on the house."
	},
	{
		date: "2026-08-24",
		setup: "Why is it easier to write jokes about dwarves?",
		punchline: "Because the bar is very, very low.",
		explanation: "'The bar is low' means the standard is low, but for dwarves, the bar is also physically low due to their height."
	},
	{
		date: "2026-08-21",
		setup: "Why did the frog become an alcoholic?",
		punchline: "He really loves hops.",
		explanation: "A pun on 'hops' - beer is made from hops (the plant), and frogs hop around. Frogs loving hops takes on a double meaning."
	},
	{
		date: "2026-08-20",
		setup: "Why are there so little books written on penguins?",
		punchline: "Because it's easier to write books on paper.",
		explanation: "A play on words with 'on' - penguins live on ice, but books are written on paper, which is a more practical surface."
	},
	{
		date: "2026-08-18",
		setup: "Why don't dwarves shop at Aldi?",
		punchline: "Because they're Lidl people.",
		explanation: "'Lidl' is a grocery store like Aldi, but 'lidl' also sounds like 'little', referring to the small stature of dwarves."
	},
	{
		date: "2026-08-17",
		setup: "The punchline sometimes arrives before the rest of the joke.",
		punchline: "What's the downside of a time-travelling joke?",
		explanation: "The setup and punchline are reversed in order, mimicking how a time-travelling joke would be confusing or out of sequence."
	},
	{
		date: "2026-08-16",
		setup: "What do you call a dog that herds bottles of wine?",
		punchline: "A Bordeaux Collie.",
		explanation: "'Bordeaux' is a famous wine region in France, and this is a pun on 'Border Collie', a breed of herding dog."
	},
	{
		date: "2026-08-15",
		setup: "Why are atoms not trustworthy?",
		punchline: "They make up everything.",
		explanation: "A pun on 'make up' - atoms literally make up all matter, but 'make up' also means to fabricate or lie."
	},
	{
		date: "2026-08-14",
		setup: "What's white and terrible at hide-and-seek?",
		punchline: "A polar bear in a coal mine.",
		explanation: "A polar bear is white and would stand out terribly against the black coal, making it impossible to hide in a coal mine."
	},
	{
		date: "2026-08-13",
		setup: "What's purple and wants to conquer the world?",
		punchline: "Alexander the Grape.",
		explanation: "A pun combining 'Alexander the Great' with 'grape' (a purple fruit), suggesting a grape with the ambitions of a conqueror."
	},
	{
		date: "2026-08-12",
		setup: "What do you call a Frenchman wearing sandals?",
		punchline: "Philippe Philoppe.",
		explanation: "A pun on the French name 'Philippe' combined with 'flip-flop', which is a type of sandal."
	},
	{
		date: "2026-08-11",
		setup: "What do you call a magician on a plane?",
		punchline: "A passenger.",
		explanation: "A magician performs tricks on stage, but a magician on a plane is just a regular passenger without the stage or audience."
	},
	{
		date: "2026-08-10",
		setup: "What's yellow and very dangerous?",
		punchline: "A canary with a machine gun.",
		explanation: "A canary is typically thought of as a small, harmless yellow bird, but adding a machine gun makes it absurdly dangerous."
	},
	{
		date: "2026-08-09",
		setup: "What do you call a bear wearing a bowtie?",
		punchline: "Overdressed.",
		explanation: "A bear in the wild would normally wear nothing, so adding a bowtie is humorous overdressing."
	},
	{
		date: "2026-08-08",
		setup: "What do you call a man who has just been in a traffic accident?",
		punchline: "An ambulance.",
		explanation: "The question uses 'man' but the answer is 'ambulance' - it's a misdirection joke where the answer is the vehicle that would respond, not a description of the man."
	},
	{
		date: "2026-08-07",
		setup: "What do you call a parachute that doesn't open?",
		punchline: "A backpack.",
		explanation: "If a parachute fails to open during a skydive, it's essentially just a backpack since it doesn't serve its intended purpose."
	},
	{
		date: "2026-08-06",
		setup: "Why can't an ostrich fly?",
		punchline: "Because he's on Interpol's most wanted list and would get arrested when he enters the airport.",
		explanation: "This is an absurdist joke - ostriches are flightless birds naturally, but the answer gives a ridiculous fictional reason instead."
	},
	{
		date: "2026-08-05",
		setup: "What do you call a penguin in Egypt?",
		punchline: "Sweaty.",
		explanation: "Penguins naturally live in cold climates. Egypt is hot, so a penguin there would be very sweaty."
	},
	{
		date: "2026-08-04",
		setup: "What do you call a lion in a petting zoo?",
		punchline: "A mistake.",
		explanation: "Lions are dangerous wild animals and completely inappropriate for a petting zoo designed for safe, gentle animals."
	},
	{
		date: "2026-08-03",
		setup: "Why do developers always use the dark theme when writing code?",
		punchline: "Because the light attracts bugs.",
		explanation: "A pun on 'bugs' - programming bugs are errors, while actual bugs are attracted to light."
	},
	{
		date: "2026-08-02",
		setup: "What do you call a bee that suffers from indecisiveness?",
		punchline: "A may-bee.",
		explanation: "'May-bee' is a pun on the word 'maybe', which means uncertainty, combined with 'bee'."
	},
	{
		date: "2026-08-01",
		setup: "What do you call a camel on the North Pole?",
		punchline: "Lost.",
		explanation: "Camels naturally live in deserts, not arctic regions like the North Pole, so one would be completely lost there."
	},
	{
		date: "2026-07-31",
		setup: "What's pink and fluffy?",
		punchline: "Pink fluff.",
		explanation: "A straightforward joke with a literal answer - pink fluff is literally something that is both pink and fluffy."
	},
	{
		date: "2026-07-30",
		setup: "What's brown and sticky?",
		punchline: "A stick.",
		explanation: "A play on words - 'sticky' usually means something adhesive, but a stick is 'sticky' in that it's a stick by nature."
	},
	{
		date: "2026-07-29",
		setup: "What's green and has 12 legs?",
		punchline: "3 frogs.",
		explanation: "The answer is misdirection - frogs are green and each frog has 4 legs, so 3 frogs would have 12 legs total."
	},
	{
		date: "2026-07-28",
		setup: "What do you call a broken can opener?",
		punchline: "A can't opener.",
		explanation: "A pun on 'can't' (cannot) - a broken can opener cannot open cans."
	},
	{
		date: "2026-07-27",
		setup: "What's as long as a foot and slippery?",
		punchline: "A slipper.",
		explanation: "A slipper is a shoe that's about as long as a foot and has a smooth, slippery surface."
	},
	{
		date: "2026-07-26",
		setup: "What's green and slides down a mountain?",
		punchline: "A skiwi.",
		explanation: "A pun combining 'ski' (what you do on mountains) with 'kiwi' (a green fruit)."
	},
	{
		date: "2026-07-25",
		setup: "What's brown and sounds like a sneeze?",
		punchline: "A shoe.",
		explanation: "'Shoe' sounds like 'achoo', the sound of a sneeze."
	},
	{
		date: "2026-07-24",
		setup: "What's white and has to stand in the corner?",
		punchline: "A naughty refrigerator.",
		explanation: "When someone is naughty, they're sent to stand in the corner as punishment. A refrigerator is white and the joke pretends it's being punished."
	},
	{
		date: "2026-07-23",
		setup: "What's black-white-black-white-black-white-black-white-BAM?",
		punchline: "A zebra falling down the stairs.",
		explanation: "The alternating black and white pattern represents a zebra's stripes, and 'BAM' is the sound of it hitting the bottom of the stairs."
	},
	{
		date: "2026-07-22",
		setup: "What hangs in a tree and yells 'I'm a green apple, I'm a green apple!' ?",
		punchline: "A colorblind red apple.",
		explanation: "A colorblind apple can't see that it's red, so it incorrectly thinks it's green."
	},
	{
		date: "2026-07-21",
		setup: "What's orange and sounds like a parrot?",
		punchline: "A carrot.",
		explanation: "'Carrot' sounds like 'parrot' when spoken, and carrots are orange."
	},
	{
		date: "2026-07-20",
		setup: "What do you call a bear without ear?",
		punchline: "B.",
		explanation: "A pun - if you remove 'ear' from 'bear', you're left with 'b' (the letter)."
	},
	{
		date: "2026-07-18",
		setup: "What hangs in a tree and yells 'I'm a banana, I'm a banana!' ?",
		punchline: "A lunatic.",
		explanation: "A lunatic is someone who acts insanely - yelling 'I'm a banana!' while hanging in a tree would certainly be considered lunatic behavior."
	},
	{
		date: "2026-07-17",
		setup: "What do you call a dog without legs?",
		punchline: "Nothing, he won't come when you call him anyway.",
		explanation: "The joke uses misdirection - the expected answer is a name, but the real answer points out that a legless dog can't come when called."
	},
	{
		date: "2026-07-16",
		setup: "What hangs in a tree and yells 'I'm an orange, I'm an orange!' ?",
		punchline: "A delusional mandarin.",
		explanation: "A mandarin is both a type of orange and a government official. The joke treats it as someone with delusions."
	},
	{
		date: "2026-07-15",
		setup: "What's white and falls upwards?",
		punchline: "An idiot snowflake.",
		explanation: "Snowflakes are white and normally fall downward, but an 'idiot snowflake' falling upwards is absurdist humor."
	},
	{
		date: "2026-07-14",
		setup: "Why does a flamingo pull up one leg to sleep?",
		punchline: "If it pulls up both legs it'll fall on it's face.",
		explanation: "A logical explanation for flamingos standing on one leg - if they lifted both legs, they'd have nothing to stand on."
	},
	{
		date: "2026-07-13",
		setup: "What do you call a snowman in the summer?",
		punchline: "A puddle.",
		explanation: "Snowmen melt in warm temperatures, turning into puddles of water."
	},
	{
		date: "2026-07-12",
		setup: "What do you call a dog who can do magic tricks?",
		punchline: "A labracadabrador.",
		explanation: "A pun combining 'Labrador' (dog breed) with 'Abracadabra' (magic word)."
	},
	{
		date: "2026-07-11",
		setup: "What do you call a boomerang that doesn't come back?",
		punchline: "A stick.",
		explanation: "A boomerang is designed to return to the thrower. If it doesn't come back, it's just a regular stick."
	},
	{
		date: "2026-07-10",
		setup: "What's red and can't fly?",
		punchline: "A brick.",
		explanation: "Bricks are red and are objects that cannot fly, making this a straightforward literal joke."
	},
	{
		date: "2026-07-09",
		setup: "What's blue and very light?",
		punchline: "Light blue.",
		explanation: "A play on words - 'light blue' is both a color and something that is blue and light in weight."
	},
	{
		date: "2026-07-08",
		setup: "What's red and tastes like yellow paint?",
		punchline: "Red paint.",
		explanation: "The joke uses misdirection - regardless of the color, paint tastes the same, so red paint tastes like paint, not like the color."
	},
	{
		date: "2026-07-07",
		setup: "There are 10 kinds of people: those who know binary,",
		punchline: "and those who don't.",
		explanation: "A joke for programmers - in binary (base 2), there are only 10 kinds of anything (0 and 1), making this pun work."
	},
	{
		date: "2026-07-06",
		setup: "What's yellow and goes up and down?",
		punchline: "A banana in an elevator.",
		explanation: "The answer is literally a yellow fruit (banana) that's moving up and down in an elevator."
	},
	{
		date: "2026-07-05",
		setup: "What's the difference between a snowman and a snowwoman?",
		punchline: "Snowballs.",
		explanation: "A suggestive pun - 'snowballs' are made of snow, but the joke implies an anatomical difference."
	},
	{
		date: "2026-04-01",
		setup: "Sorry, no older jokes available :(",
		punchline: "April Fool's! Hahahahahahahahaha but seriously, no older jokes before this one.",
		explanation: "The setup tricks the user into thinking there are no older jokes, but the punchline is itself the April Fool's joke."
	}
];
