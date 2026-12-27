"""The sample question bank: 40 questions (shared by the bank and the editor pages)."""
T = {'H': 'Helmets', 'B': 'Tyres and brakes', 'F': 'Family and children', 'W': 'Weather and night', 'R': 'Rules and papers', 'Y': 'Your bike'}
RAW = [
    ('H', 'Which part of the helmet must be fastened on every ride?'), ('H', 'What does an ISI mark on a helmet tell you?'),
    ('B', 'How often should you check the tyre pressure?'), ('B', 'What should you do if the brake lever feels soft?'),
    ('Y', 'What does the amber ABS light on the panel mean?'), ('R', 'Which papers must you carry when you ride?'),
    ('W', 'What is a safe following distance on a wet road?'), ('F', 'Is it fine to carry a child in front of you on the bike?'),
    ('B', 'When should the tyres be checked for pressure?'), ('W', 'How do you brake safely on a gravel road?'),
    ('H', 'How should a helmet fit?'), ('H', 'How tight should the helmet strap be?'),
    ('W', 'How should you ride through water on the road?'), ('R', 'What is the first thing to do at a red signal?'),
    ('Y', 'Where is the tyre pressure sticker on your bike?'), ('F', 'At what age may a child sit as a pillion in a helmet?'),
    ('B', 'What does a worn tyre tread cause on a wet road?'), ('Y', 'What does the neutral light show?'),
    ('W', 'How far should you see at night with the low beam?'), ('R', 'What does a solid white line on the road mean?'),
    ('B', 'Why test the brakes gently after a puddle?'), ('F', 'Where should a child pillion rest their feet?'),
    ('H', 'When should a helmet be replaced?'), ('Y', 'What does the engine oil light mean?'),
    ('W', 'Why does a bike skid in the first rain?'), ('R', 'Who must wear a helmet on a two-wheeler?'),
    ('B', 'Which brake do you press first in an emergency?'), ('Y', 'How often should the chain be checked?'),
    ('F', 'May a child ride without holding on?'), ('W', 'What should you do when fog reduces your view?'),
    ('H', 'Why use a visor in the rain?'), ('R', 'What must you do before turning?'),
    ('B', 'What tyre pressure should a loaded bike have?'), ('Y', 'When is the first service of a new bike due?'),
    ('F', 'Why should a child wear a helmet of the right size?'), ('W', 'How should you use the indicators at night?'),
    ('R', 'What is the speed limit near a school?'), ('H', 'What is the best colour of helmet for night riding?'),
    ('Y', 'How do you check that the side stand is up?'), ('R', 'What should you do after a minor fall?')]
ARCH = {19, 38}
REV = {35, 36, 37}
DRAFT = {33, 34, 40}
PIC = {5, 12, 18, 24, 27, 31}
QS = []
for i, (t, q) in enumerate(RAW, 1):
    s = 'Archived' if i in ARCH else 'In review' if i in REV else 'Draft' if i in DRAFT else 'Published'
    QS.append(dict(n=i, q=q, tp=T[t], s=s, pic=i in PIC, hi=s in ('Published', 'Archived')))
