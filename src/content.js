/* Content: introductory chemistry, chapters 01–07. */
const nuc = (a, z, sym, ch = '') =>
  `<span class="nuc"><span class="nuc-s"><span>${a}</span><span>${z}</span></span>${sym}${ch ? `<sup>${ch}</sup>` : ''}</span>`;

const CHAPTERS = [
  {
    id: 1, sol: 'cu', solName: 'CuSO₄(aq)', solFull: 'copper(II) sulfate, blue solution',
    short: 'Intro', title: 'Introduction to chemistry',
    sum: 'What chemistry studies, where it comes from and which physical quantities are fundamental.',
    sections: [
      { id: 'what', t: 'What chemistry is', html: `
        <div class="def"><span class="eyebrow">Definition</span><p>Chemistry is the natural science that studies the <b>composition, structure and properties of matter</b> and <b>how matter changes</b>.</p></div>
        <p><span class="term">Matter</span> is anything that has mass and takes up space (volume).</p>` },
      { id: 'history', t: 'From alchemy to science', html: `
        <p>Modern chemistry grew out of <span class="term">alchemy</span> (Arabic <i>al-kimia</i>: the art of transformation). It began with three milestones:</p>
        <ol class="timeline">
          <li><b>before</b><strong>Alchemy</strong><span>al-kimia, the art of transformation</span></li>
          <li><b>1789</b><strong>Law of conservation of mass</strong><span>Lavoisier</span></li>
          <li><b>1799</b><strong>Law of definite proportions</strong><span>Proust</span></li>
          <li><b>1803–1808</b><strong>Atomic theory</strong><span>Dalton</span></li>
        </ol>` },
      { id: 'mass', t: 'Mass and volume', html: `
        <div class="tiles">
          <div class="tile plate"><span class="eyebrow">Base quantity</span><h4>Mass</h4><p>Measured with a balance.</p>
            <dl class="kv"><dt>symbol</dt><dd>m</dd><dt>base unit</dt><dd>kg</dd></dl></div>
          <div class="tile plate"><span class="eyebrow">Derived quantity</span><h4>Volume</h4><p>Derived from length.</p>
            <dl class="kv"><dt>symbol</dt><dd>V</dd><dt>units</dt><dd>m³, L, mL</dd></dl></div>
        </div>` },
      { id: 'quantities', t: 'Base physical quantities', html: `
        <p>Each of the seven base quantities has its own symbol and its own base unit.</p>
        <div data-w="si"></div>` },
      { id: 'constant', t: 'Constants and variables', html: `
        <div class="tiles">
          <div class="tile plate"><h4>Constant</h4><p>A quantity with a <b>fixed value</b>, for example the mass of an electron or the speed of light.</p></div>
          <div class="tile plate"><h4>Variable</h4><p>A quantity whose <b>value can change</b>: temperature, pressure, volume.</p></div>
        </div>
        <div data-w="sort-const"></div>` },
    ],
  },
  {
    id: 2, sol: 'cr', solName: 'K₂Cr₂O₇(aq)', solFull: 'potassium dichromate, orange solution',
    short: 'Hazards', title: 'Hazardous substances',
    sum: 'The GHS system, the three groups of hazardous substances, and H and P statements.',
    sections: [
      { id: 'ghs', t: 'The GHS system', html: `
        <div class="def"><span class="eyebrow">Definition</span><p><b>GHS</b> is the internationally agreed system for labelling chemicals (<i>Globally Harmonized System</i>).</p></div>` },
      { id: 'groups', t: 'Three groups of hazardous substances', html: `
        <div class="tiles">
          <div class="tile plate"><span class="big">1</span><h4>Physical hazards</h4></div>
          <div class="tile plate"><span class="big">2</span><h4>Health hazards</h4></div>
          <div class="tile plate"><span class="big">3</span><h4>Environmental hazards</h4></div>
        </div>` },
      { id: 'hp', t: 'H and P statements', html: `
        <p>Besides pictograms, hazardous substances are also labelled with statements. They used to be called R/S phrases; today they are <span class="term">H/P statements</span>.</p>
        <div class="tiles">
          <div class="tile plate"><span class="big">H</span><h4>Hazard statements</h4><p>They describe the <b>hazard of the substance</b>.</p><dl class="kv"><dt>formerly</dt><dd>R phrases (risk)</dd></dl></div>
          <div class="tile plate"><span class="big">P</span><h4>Precautionary statements</h4><p>They describe <b>how to handle the substance</b> (precautions).</p><dl class="kv"><dt>formerly</dt><dd>S phrases (safety)</dd></dl></div>
        </div>
        <div data-w="sort-hp"></div>` },
    ],
  },
  {
    id: 3, sol: 'mn', solName: 'KMnO₄(aq)', solFull: 'potassium permanganate, violet solution',
    short: 'Toxicology', title: 'Toxicology',
    sum: 'Poisoning, routes of exposure and the median lethal dose LD₅₀.',
    sections: [
      { id: 'science', t: 'The science of poisons', html: `
        <div class="def"><span class="eyebrow">Definition</span><p><b>Toxicology</b> is the study of toxic substances and how they act.</p></div>
        <p>Poisoning can be <span class="term">acute</span> or <span class="term">chronic</span>.</p>` },
      { id: 'routes', t: 'Routes of exposure', html: `
        <div class="tiles">
          <div class="tile plate"><h4>Oral</h4><p>By swallowing.</p></div>
          <div class="tile plate"><h4>Inhalation</h4><p>Through the respiratory system.</p></div>
          <div class="tile plate"><h4>Dermal</h4><p>Through the skin.</p></div>
          <div class="tile plate"><h4>Intravenous</h4><p>Into a vein.</p></div>
        </div>` },
      { id: 'ld50', t: 'Median lethal dose LD₅₀', html: `
        <div class="def"><span class="eyebrow">Definition</span><p><b>LD<sub>50</sub></b> is the amount of a substance that kills <b>half</b> of a tested population.</p></div>
        <ul class="pts">
          <li>Unit: <b>mg of substance per kg of body mass</b>.</li>
          <li>Together with the value we state the <b>test animal</b> and the <b>route of administration</b>.</li>
        </ul>` },
      { id: 'calc', t: 'Worked example', html: `
        <div class="example plate"><span class="eyebrow">Example</span>
          <p>LD<sub>50</sub>(KCN) = 8.5 mg/kg and a mouse has a mass of 20 g. What dose kills half of a population of mice?</p>
          <ol><li>Convert the mass to kilograms: m(mouse) = 20 g = 0.020 kg.</li>
              <li>Multiply: x = 8.5 mg/kg · 0.020 kg.</li></ol>
          <p class="res">x = 0.17 mg KCN per mouse</p></div>
        <div data-w="ld50"></div>` },
    ],
  },
  {
    id: 4, sol: 'ni', solName: 'NiSO₄(aq)', solFull: 'nickel(II) sulfate, green solution',
    short: 'Atom', title: 'Atomic structure',
    sum: 'Nucleus and electron cloud, subatomic particles, atomic and mass number, and nuclide notation.',
    sections: [
      { id: 'atom', t: 'The atom', html: `
        <div class="def"><span class="eyebrow">Definition</span><p>An <b>atom</b> is the smallest particle that still has the chemical properties of an element.</p></div>
        <p>An atom is made of:</p>
        <ul class="pts"><li>a <b>nucleus</b> with a positive electric charge,</li><li>an <b>electron cloud</b> of electrons with a negative electric charge.</li></ul>` },
      { id: 'particles', t: 'Subatomic particles', html: `
        <div class="tbl-wrap"><table class="tbl">
          <thead><tr><th>Particle</th><th>Symbol</th><th>Charge</th><th>Location</th></tr></thead>
          <tbody>
            <tr><td>proton</td><td class="sym">p⁺</td><td>+1</td><td>nucleus</td></tr>
            <tr><td>neutron</td><td class="sym">n⁰</td><td>0</td><td>nucleus</td></tr>
            <tr><td>electron</td><td class="sym">e⁻</td><td>−1</td><td>space around the nucleus</td></tr>
          </tbody></table></div>
        <p>Protons and neutrons sit together in the nucleus, so together they are called <span class="term">nucleons</span>.</p>
        <p>In a neutral atom the <b>number of protons equals the number of electrons</b>, so the atom has no overall electric charge.</p>` },
      { id: 'size', t: 'Size and mass', html: `
        <div class="tiles">
          <div class="tile plate"><span class="big">20,000–100,000×</span><p>How many times smaller the nucleus is than the whole atom.</p></div>
          <div class="tile plate"><span class="big">≈ 1/1836</span><p>The mass of an electron compared with a proton. It is negligible.</p></div>
          <div class="tile plate"><span class="big">p⁺ ≈ n⁰</span><p>Protons and neutrons have about the same mass. Almost all of an atom's mass is in the nucleus.</p></div>
        </div>` },
      { id: 'numbers', t: 'Atomic number and mass number', html: `
        <div class="tiles">
          <div class="tile plate"><span class="big">Z</span><h4>Atomic number</h4><p>Number of protons = number of electrons in a neutral atom. It is a whole number and uniquely identifies the element. The periodic table orders elements by increasing Z.</p></div>
          <div class="tile plate"><span class="big">A</span><h4>Mass number</h4><p>Number of protons + number of neutrons, the total number of nucleons.</p></div>
        </div>
        <div class="well formula">A = Z + N &nbsp;&nbsp;⟶&nbsp;&nbsp; N = A − Z<small>N is the number of neutrons</small></div>` },
      { id: 'ar', t: 'Relative atomic mass', html: `
        <div class="def"><span class="eyebrow">Definition</span><p><b>A<sub>r</sub></b> tells how many times the mass of an atom is greater than <b>1/12 of the mass of a carbon-12 (<sup>12</sup>C) atom</b>.</p></div>` },
      { id: 'notation', t: 'Nuclide notation', html: `
        <p>The mass number is written at the top left and the atomic number at the bottom left of the element symbol.</p>
        <div class="well formula"><span class="nuc" style="font-size:1.9em"><span class="nuc-s"><span>A</span><span>Z</span></span>X</span></div>
        <div class="tbl-wrap"><table class="tbl">
          <thead><tr><th>Notation</th><th>Z</th><th>A</th><th class="raw">p⁺</th><th class="raw">e⁻</th><th class="raw">n⁰</th></tr></thead>
          <tbody>
            <tr><td>${nuc(12, 6, 'C')}</td><td>6</td><td>12</td><td>6</td><td>6</td><td>6</td></tr>
            <tr><td>${nuc(23, 11, 'Na')}</td><td>11</td><td>23</td><td>11</td><td>11</td><td>12</td></tr>
            <tr><td>${nuc(32, 16, 'S')}</td><td>16</td><td>32</td><td>16</td><td>16</td><td>16</td></tr>
          </tbody></table></div>
        <div data-w="atom"></div>` },
    ],
  },
  {
    id: 5, sol: 'co', solName: 'CoCl₂(aq)', solFull: 'cobalt(II) chloride, pink solution',
    short: 'Isotopes', title: 'Isotopes',
    sum: 'Atoms of the same element with different numbers of neutrons, and how to calculate relative atomic mass.',
    sections: [
      { id: 'what', t: 'What isotopes are', html: `
        <div class="def"><span class="eyebrow">Definition</span><p><b>Isotopes</b> are atoms of the same element that differ in <b>mass number</b>, that is, in the number of neutrons.</p></div>
        <p>The isotopes of hydrogen are an example:</p>
        <div data-w="h-iso"></div>` },
      { id: 'properties', t: 'Properties and naming', html: `
        <ul class="pts">
          <li>Different isotopes have the <b>same chemical properties</b>.</li>
          <li>They are usually named by their mass number, for example <b>uranium-235</b>.</li>
          <li>Some elements have only one natural isotope, but most occur as a mixture of several, for example oxygen-16, oxygen-17 and oxygen-18.</li>
          <li>Besides natural isotopes there are also <b>artificially produced</b> ones.</li>
        </ul>` },
      { id: 'ar', t: 'Relative atomic mass of an element', html: `
        <p>From the A<sub>r</sub> of the element we can tell which isotope dominates in nature: its mass number is the closest to the A<sub>r</sub> of the element.</p>
        <p>We can calculate the A<sub>r</sub> of an element if we know the abundance (fraction) and the relative atomic mass of each isotope:</p>
        <div class="well formula">A<sub>r</sub>(element) = fraction<sub>1</sub> · A<sub>r,1</sub> + fraction<sub>2</sub> · A<sub>r,2</sub> + …</div>
        <div data-w="iso"></div>` },
    ],
  },
  {
    id: 6, sol: 'cy', solName: 'K₂CrO₄(aq)', solFull: 'potassium chromate, yellow solution',
    short: 'Ions', title: 'Ions',
    sum: 'How cations and anions form, how to write them and how to name them.',
    sections: [
      { id: 'forming', t: 'How an ion forms', html: `
        <div class="def"><span class="eyebrow">Definition</span><p><b>Ions</b> are particles with an electric charge. An ion forms when an atom <b>gains or loses electrons</b>.</p></div>
        <div class="tiles">
          <div class="tile plate"><span class="big">+</span><h4>Cation</h4><p>The atom <b>loses</b> e⁻ and becomes a positively charged ion.</p>
            <p class="mono">K → K⁺ + 1e⁻<br>Ca → Ca²⁺ + 2e⁻</p></div>
          <div class="tile plate"><span class="big">−</span><h4>Anion</h4><p>The atom <b>gains</b> e⁻ and becomes a negatively charged ion.</p>
            <p class="mono">Cl + 1e⁻ → Cl⁻<br>O + 2e⁻ → O²⁻<br>S + 2e⁻ → S²⁻</p></div>
        </div>
        <p>The charge of an ion is written at the <b>top right</b> of the element symbol: K<sup>+</sup>, Ca<sup>2+</sup>, Cl<sup>−</sup>.</p>` },
      { id: 'cations', t: 'Naming cations', html: `
        <p>A simple cation keeps the name of the element followed by the word ion: potassium → <b>potassium ion</b>, calcium → <b>calcium ion</b>.</p>
        <p>Transition elements can form ions with different charges (for example Fe<sup>2+</sup> and Fe<sup>3+</sup>), so the charge is shown with a Roman numeral: <b>iron(II) ion</b> and <b>iron(III) ion</b>.</p>` },
      { id: 'anions', t: 'Naming anions', html: `
        <p>A simple anion takes the stem of the element name, the ending <b>-ide</b> and the word ion.</p>
        <div class="tbl-wrap"><table class="tbl">
          <thead><tr><th>Ion</th><th>Name</th></tr></thead>
          <tbody>
            <tr><td class="sym">Cl⁻</td><td>chloride ion</td></tr>
            <tr><td class="sym">O²⁻</td><td>oxide ion</td></tr>
            <tr><td class="sym">S²⁻</td><td>sulfide ion</td></tr>
            <tr><td class="sym">N³⁻</td><td>nitride ion</td></tr>
            <tr><td class="sym">P³⁻</td><td>phosphide ion</td></tr>
            <tr><td class="sym">H⁻</td><td>hydride ion</td></tr>
          </tbody></table></div>` },
      { id: 'groups', t: 'Which elements form ions', html: `
        <ul class="pts">
          <li>Elements in <b>group VII</b> (group 17) are one electron short of a full outer shell. By gaining one electron they form an ion with a <b>1−</b> charge.</li>
          <li>Atoms of the <b>noble gases</b> (group VIII, group 18) do not form ions, because they already have a stable electron configuration (an octet).</li>
        </ul>` },
      { id: 'difference', t: 'An ion differs from its atom only in electrons', html: `
        <div class="tbl-wrap"><table class="tbl">
          <thead><tr><th>Particle</th><th>Protons</th><th>Neutrons</th><th>Electrons</th></tr></thead>
          <tbody>
            <tr><td>${nuc(23, 11, 'Na')}</td><td>11</td><td>12</td><td>11</td></tr>
            <tr class="hl"><td>${nuc(23, 11, 'Na', '+')}</td><td>11</td><td>12</td><td>10</td></tr>
            <tr><td>${nuc(40, 20, 'Ca')}</td><td>20</td><td>20</td><td>20</td></tr>
            <tr class="hl"><td>${nuc(40, 20, 'Ca', '2+')}</td><td>20</td><td>20</td><td>18</td></tr>
            <tr><td>${nuc(16, 8, 'O')}</td><td>8</td><td>8</td><td>8</td></tr>
            <tr class="hl"><td>${nuc(16, 8, 'O', '2−')}</td><td>8</td><td>8</td><td>10</td></tr>
          </tbody></table></div>
        <div data-w="ion"></div>` },
    ],
  },
  {
    id: 7, sol: 'am', solName: '[Cu(NH₃)₄]²⁺(aq)', solFull: 'tetraamminecopper(II) ion, deep blue solution',
    short: 'Electrons', title: 'Electron configuration',
    sum: 'Orbitals, the rules for filling them, electron configuration and the excited state.',
    sections: [
      { id: 'orbital', t: 'Orbitals', html: `
        <p>Electrons move around the nucleus in a region of space called an orbital.</p>
        <div class="def"><span class="eyebrow">Definition</span><p>An <b>atomic orbital</b> is the region around the nucleus where an electron is found with <b>95 % probability</b>.</p></div>
        <p>In 5 % of cases the electron can be outside this region. Orbitals differ in shape, size and orientation in space.</p>
        <div data-w="shapes"></div>
        <p>d and f orbitals have even more complex shapes.</p>` },
      { id: 'rules', t: 'Three rules for placing electrons', html: `
        <p>The arrangement of electrons in orbitals is called the <span class="term">electron configuration</span>.</p>
        <div class="tiles">
          <div class="tile plate"><span class="eyebrow">1 · Aufbau</span><h4>Aufbau principle</h4><p>Electrons fill the orbitals with the <b>lowest energy</b> first.</p></div>
          <div class="tile plate"><span class="eyebrow">2 · Wolfgang Pauli, 1925</span><h4>Pauli exclusion principle</h4><p>One orbital holds <b>at most two electrons</b>, and they must have opposite spins (↑↓). Together they form an electron pair.</p></div>
          <div class="tile plate"><span class="eyebrow">3 · Friedrich Hund, 1925</span><h4>Hund's rule</h4><p>Electrons occupy orbitals of equal energy (degenerate orbitals) <b>singly with parallel spins</b> before they start to pair up.</p></div>
        </div>
        <div class="well formula" style="font-size:clamp(.82rem,2.4vw,1.1rem)">1s &lt; 2s &lt; 2p &lt; 3s &lt; 3p &lt; 4s &lt; 3d &lt; 4p &lt; 5s &lt; 4d &lt; 5p &lt; 6s …<small>order in which orbitals fill, by energy</small></div>` },
      { id: 'writing', t: 'Writing an electron configuration', html: `
        <div class="tbl-wrap"><table class="tbl">
          <thead><tr><th>Atom</th><th>Electrons</th><th>Configuration</th></tr></thead>
          <tbody>
            <tr><td>H</td><td>1</td><td class="sym">1s¹</td></tr>
            <tr><td>Li</td><td>3</td><td class="sym">1s² 2s¹</td></tr>
            <tr><td>Ne</td><td>10</td><td class="sym">1s² 2s² 2p⁶</td></tr>
            <tr class="hl"><td>Ga</td><td>31</td><td class="sym">[Ar] 4s² 3d¹⁰ 4p¹</td></tr>
          </tbody></table></div>
        <p>The last row uses the <b>noble gas shorthand</b>: the inner electrons are replaced by the symbol of a noble gas in square brackets.</p>
        <div data-w="config"></div>` },
      { id: 'shells', t: 'Shells and subshells', html: `
        <p>An <span class="term">electron shell</span> is the part of the electron cloud where electrons have similar energy (n = 1, 2, 3, 4 …). A <span class="term">subshell</span> is the part of a shell where the orbitals have the same energy: 2p<sub>x</sub>, 2p<sub>y</sub> and 2p<sub>z</sub> belong to the 2p subshell.</p>
        <div class="well formula">maximum electrons in a shell = 2 · n²</div>
        <div class="tiles">
          <div class="tile plate"><span class="eyebrow">n = 1</span><span class="big">2</span></div>
          <div class="tile plate"><span class="eyebrow">n = 2</span><span class="big">8</span></div>
          <div class="tile plate"><span class="eyebrow">n = 3</span><span class="big">18</span></div>
          <div class="tile plate"><span class="eyebrow">n = 4</span><span class="big">32</span></div>
        </div>` },
      { id: 'valence', t: 'Valence electrons', html: `
        <p>The chemical properties of an element are set by how full its <b>outer shell</b> is. This shell is called the <span class="term">valence shell</span>, and the electrons in it are <span class="term">valence electrons</span>.</p>` },
      { id: 'excited', t: 'The excited state', html: `
        <p>The ground state of an atom is the most energetically favourable. If we give the atom energy, an electron can jump to a higher energy orbital. This is the <span class="term">excited state</span>. When the electron falls back to the ground state it <b>releases energy as light</b>.</p>
        <div data-w="excite"></div>` },
    ],
  },
];

/* Questions: [chapter, question, [options; the first is correct], explanation] */
const QUESTIONS = [
  [1, 'What does chemistry study?', ['The composition, structure and properties of matter and how matter changes', 'The motion of bodies and the forces between them', 'The structure and function of living things', 'The formation and structure of the Earth'], 'Chemistry is the natural science of the composition, structure, properties and changes of matter.'],
  [1, 'What is matter?', ['Anything that has mass and volume', 'Anything we can see', 'Anything that is solid', 'Anything that has energy'], 'Matter is anything that has mass and takes up space.'],
  [1, 'What did modern chemistry develop from?', ['Alchemy', 'Astronomy', 'Medicine', 'Geometry'], 'The word comes from the Arabic al-kimia, the art of transformation.'],
  [1, 'Who stated the law of conservation of mass in 1789?', ['Lavoisier', 'Proust', 'Dalton', 'Pauli'], 'Lavoisier, in 1789.'],
  [1, 'Which law did Proust state in 1799?', ['The law of definite proportions', 'The law of conservation of mass', 'Atomic theory', 'The exclusion principle'], 'Proust\'s law is about definite (constant) mass ratios.'],
  [1, 'Whose atomic theory dates from 1803 to 1808?', ['Dalton\'s', 'Lavoisier\'s', 'Proust\'s', 'Hund\'s'], 'Dalton\'s atomic theory was developed around 1803 to 1808.'],
  [1, 'What is the base unit of mass?', ['kg', 'g', 'mol', 'L'], 'Mass is a base quantity with the symbol m and the base unit kilogram.'],
  [1, 'Which of these quantities is derived?', ['Volume', 'Mass', 'Time', 'Temperature'], 'Volume (V) is a derived quantity; its units are m³, L and mL.'],
  [1, 'What is the base unit of amount of substance?', ['mol', 'kg', 'kelvin', 'candela'], 'Amount of substance has the symbol n and the unit mol.'],
  [1, 'What is the base unit of temperature?', ['kelvin', 'degree Celsius', 'ampere', 'candela'], 'Temperature has the symbol T and the base unit kelvin (K).'],
  [1, 'Which of these quantities is a constant?', ['The speed of light', 'Temperature', 'Pressure', 'Volume'], 'A constant has a fixed value, for example the mass of an electron or the speed of light.'],
  [1, 'Which of these quantities is a variable?', ['Pressure', 'The mass of an electron', 'The speed of light'], 'A variable can change: temperature, pressure, volume.'],

  [2, 'What is GHS?', ['An internationally agreed system for labelling chemicals', 'A list of all known chemical elements', 'A European law banning poisons', 'A unit for measuring toxicity'], 'GHS stands for Globally Harmonized System.'],
  [2, 'What does GHS stand for?', ['Globally Harmonized System', 'General Hazard Standard', 'Global Health Service', 'Guide for Hazardous Substances'], 'Globally Harmonized System.'],
  [2, 'Which of these is NOT a GHS group of hazards?', ['Electrical hazards', 'Physical hazards', 'Health hazards', 'Environmental hazards'], 'The three groups are physical, health and environmental hazards.'],
  [2, 'What do H statements describe?', ['The hazard of the substance', 'How to handle the substance', 'The price of the substance', 'The chemical formula of the substance'], 'H statements (hazard statements) are warnings.'],
  [2, 'What do P statements describe?', ['How to handle the substance', 'The hazard of the substance', 'Who discovered the substance', 'How much substance is in the package'], 'P statements (precautionary statements) give precautions.'],
  [2, 'What were H statements called before?', ['R phrases', 'S phrases', 'P phrases', 'N phrases'], 'R as in risk. The old R/S phrases are today\'s H/P statements.'],
  [2, 'What were P statements called before?', ['S phrases', 'R phrases', 'H phrases', 'T phrases'], 'The old S phrases are today\'s P statements.'],
  [2, 'Besides H and P statements, how else are hazardous substances labelled?', ['With pictograms', 'With the colour of the cap', 'With the shape of the bottle', 'With a barcode'], 'Pictograms are used together with H and P statements.'],

  [3, 'What is toxicology?', ['The study of toxic substances and how they act', 'The study of atomic structure', 'The study of labelling chemicals', 'The study of chemical reactions in the cell'], 'Toxicology studies toxic substances and their effects.'],
  [3, 'Which two kinds of poisoning are there?', ['Acute and chronic', 'Oral and dermal', 'Physical and chemical', 'Natural and artificial'], 'Poisoning is acute or chronic. Oral and dermal are routes of exposure.'],
  [3, 'What is exposure through the skin called?', ['Dermal', 'Oral', 'Inhalation', 'Intravenous'], 'Dermal means through the skin.'],
  [3, 'What does inhalation mean?', ['Entry through the respiratory system', 'Entry by swallowing', 'Entry through the skin', 'Entry into a vein'], 'Inhalation is respiratory exposure, through the airways.'],
  [3, 'What does intravenous mean?', ['Into a vein', 'Through the skin', 'By swallowing', 'Through the airways'], 'Intravenous means into a vein.'],
  [3, 'What does LD₅₀ tell us?', ['The amount of a substance that kills half of a tested population', 'The amount of a substance that kills all tested animals', 'The smallest amount of a substance that can be detected', 'The time it takes a substance to break down by half'], 'LD₅₀ is the median lethal dose.'],
  [3, 'In which unit is LD₅₀ given?', ['mg of substance / kg of body mass', 'g / mol', 'mg / L', 'kg / m³'], 'Milligrams of substance per kilogram of body mass.'],
  [3, 'What is stated together with an LD₅₀ value?', ['The test animal and the route of administration', 'The colour and smell of the substance', 'The name of the manufacturer', 'The boiling point'], 'The value depends on the species and on the route of exposure.'],
  [3, 'LD₅₀(KCN) = 8.5 mg/kg. What dose corresponds to a mouse with a mass of 20 g?', ['0.17 mg', '1.7 mg', '170 mg', '0.425 mg'], 'x = 8.5 mg/kg · 0.020 kg = 0.17 mg.'],
  [3, 'Substance A has an LD₅₀ of 5 mg/kg and substance B 500 mg/kg (same animal, same route). Which is more toxic?', ['Substance A', 'Substance B', 'They are equally toxic'], 'A lower LD₅₀ means a smaller amount already kills half of the population.'],

  [4, 'What is an atom?', ['The smallest particle with the chemical properties of an element', 'The smallest particle with an electric charge', 'A particle made only of protons', 'The smallest particle of a compound'], 'An atom is the smallest particle that still has the chemical properties of an element.'],
  [4, 'Which particles are in the atomic nucleus?', ['Protons and neutrons', 'Protons and electrons', 'Only neutrons', 'Electrons and neutrons'], 'Together, protons and neutrons are called nucleons.'],
  [4, 'What is the charge of a neutron?', ['0', '+1', '−1', '+2'], 'A neutron (n⁰) has no charge.'],
  [4, 'What does the atomic number Z tell us?', ['The number of protons', 'The number of neutrons', 'The sum of protons and neutrons', 'The mass of the atom in grams'], 'Z = number of protons = number of electrons in a neutral atom.'],
  [4, 'What is the mass number A?', ['The sum of protons and neutrons', 'The number of electrons', 'The number of protons', 'The difference between protons and neutrons'], 'A = Z + N, the total number of nucleons.'],
  [4, 'Why is an atom electrically neutral overall?', ['It has the same number of protons and electrons', 'It has the same number of protons and neutrons', 'Neutrons cancel the charge of the protons', 'Electrons have no charge'], 'The positive charge of the protons equals the negative charge of the electrons.'],
  [4, 'How does the mass of an electron compare with the mass of a proton?', ['About 1/1836', 'About the same', 'About 1/12', 'About 1836 times greater'], 'The electron\'s mass is negligible, so almost all of an atom\'s mass is in the nucleus.'],
  [4, 'How big is the nucleus compared with the whole atom?', ['20,000 to 100,000 times smaller', '10 to 100 times smaller', 'About the same size', '1836 times smaller'], 'The nucleus is extremely small, yet it holds almost all the mass.'],
  [4, 'How many neutrons does a sodium atom with A = 23 and Z = 11 have?', ['12', '11', '23', '34'], 'N = A − Z = 23 − 11 = 12.'],
  [4, 'How many electrons does a neutral sulfur atom (Z = 16, A = 32) have?', ['16', '32', '48', '8'], 'In a neutral atom the number of electrons equals Z.'],
  [4, 'For relative atomic mass A<sub>r</sub>, what is the mass of an atom compared with?', ['1/12 of the mass of a ¹²C atom', 'The mass of a hydrogen atom', 'The mass of one proton', 'The mass of an oxygen atom'], 'A<sub>r</sub> tells how many times the mass of an atom is greater than 1/12 of the mass of a ¹²C atom.'],

  [5, 'How do isotopes of the same element differ?', ['In the number of neutrons', 'In the number of protons', 'In the number of electrons', 'In their chemical properties'], 'Isotopes have the same Z and a different mass number.'],
  [5, 'Which isotope of hydrogen is radioactive?', ['Tritium', 'Protium', 'Deuterium', 'None'], 'Tritium (³H) is radioactive.'],
  [5, 'Which isotope of hydrogen is the most common in nature?', ['Protium', 'Deuterium', 'Tritium', 'They are equally common'], 'Protium (¹H) makes up 99.985 % of hydrogen.'],
  [5, 'How many neutrons does deuterium (²H) have?', ['1', '0', '2', '3'], 'A = 2 and Z = 1, so N = 1.'],
  [5, 'Which properties are the same for isotopes of one element?', ['Chemical properties', 'Mass numbers', 'Number of neutrons', 'Atomic masses'], 'Different isotopes have the same chemical properties.'],
  [5, 'What does the number in the name uranium-235 mean?', ['The mass number', 'The atomic number', 'The number of neutrons', 'The number of electrons'], 'Isotopes are usually named by their mass number.'],
  [5, 'How can you tell from the A<sub>r</sub> of an element which isotope dominates in nature?', ['Its mass number is closest to the A<sub>r</sub> of the element', 'The lightest isotope always dominates', 'The heaviest isotope always dominates', 'You cannot tell'], 'The A<sub>r</sub> of an element is a weighted average, so it is close to the most common isotope.'],
  [5, 'An element has two isotopes: 75 % with A<sub>r</sub> = 35 and 25 % with A<sub>r</sub> = 37. What is the A<sub>r</sub> of the element?', ['35.5', '36', '35', '36.5'], '0.75 · 35 + 0.25 · 37 = 26.25 + 9.25 = 35.5.'],
  [5, 'Which are the natural isotopes of oxygen?', ['Oxygen-16, oxygen-17 and oxygen-18', 'Oxygen-8, oxygen-9 and oxygen-10', 'Oxygen-14, oxygen-15 and oxygen-16', 'Only oxygen-16'], 'Most elements occur as a mixture of several isotopes.'],

  [6, 'What is an ion?', ['A particle with an electric charge', 'An atom without neutrons', 'A particle without electrons', 'A neutral particle in the nucleus'], 'An ion forms when an atom gains or loses electrons.'],
  [6, 'How does a cation form?', ['The atom loses electrons', 'The atom gains electrons', 'The atom loses protons', 'The atom gains neutrons'], 'When an atom loses e⁻, a positively charged ion forms.'],
  [6, 'How does an anion form?', ['The atom gains electrons', 'The atom loses electrons', 'The atom gains protons', 'The atom loses neutrons'], 'When an atom gains e⁻, a negatively charged ion forms.'],
  [6, 'How many electrons does a calcium atom lose to form Ca²⁺?', ['2', '1', '3', '20'], 'Ca → Ca²⁺ + 2e⁻.'],
  [6, 'What is the name of the ion Cl⁻?', ['Chloride ion', 'Chlorine ion', 'Chlorate ion', 'Chlorite ion'], 'Simple anions take the ending -ide.'],
  [6, 'What is the name of the ion S²⁻?', ['Sulfide ion', 'Sulfur ion', 'Sulfate ion', 'Sulfite ion'], 'Stem sulf- and the ending -ide.'],
  [6, 'What is the name of the ion N³⁻?', ['Nitride ion', 'Nitrogen ion', 'Nitrate ion', 'Nitrite ion'], 'Stem nitr- and the ending -ide.'],
  [6, 'What is the name of the ion Fe³⁺?', ['Iron(III) ion', 'Iron(II) ion', 'Ferride ion', 'Iron ide ion'], 'Transition elements form ions with different charges, so the charge is shown with a Roman numeral.'],
  [6, 'What is the name of the ion K⁺?', ['Potassium ion', 'Potasside ion', 'Calcium ion', 'Potassate ion'], 'A simple cation keeps the element name followed by the word ion.'],
  [6, 'Why do noble gas atoms not form ions?', ['They already have a stable electron configuration', 'They have no electrons', 'They have too many neutrons', 'They are always gases'], 'Group VIII (18) has an octet, so the atoms are stable.'],
  [6, 'What charge do ions of group VII elements have?', ['1−', '1+', '2−', '7+'], 'They are one electron short of a full outer shell, so they gain one.'],
  [6, 'How many electrons does the ion Ca²⁺ (Z = 20) have?', ['18', '20', '22', '2'], 'It lost 2 electrons: 20 − 2 = 18.'],
  [6, 'How many electrons does the ion O²⁻ (Z = 8) have?', ['10', '8', '6', '2'], 'It gained 2 electrons: 8 + 2 = 10.'],
  [6, 'How does an ion differ from an atom of the same element?', ['In the number of electrons', 'In the number of protons', 'In the number of neutrons', 'In the mass number'], 'Protons and neutrons stay the same; only the number of electrons changes.'],

  [7, 'What is an atomic orbital?', ['The region around the nucleus where an electron is found with 95 % probability', 'The circular path an electron travels', 'The space in the nucleus where protons are', 'The distance between the nucleus and an electron'], 'An orbital is a region of probability. In 5 % of cases the electron is outside it.'],
  [7, 'What shape is an s orbital?', ['Spherical', 'Dumbbell-shaped, two lobes', 'Ring-shaped', 'Cube-shaped'], 's orbitals are spheres, p orbitals have two lobes.'],
  [7, 'How do the p<sub>x</sub>, p<sub>y</sub> and p<sub>z</sub> orbitals differ?', ['In their orientation in space', 'In energy', 'In the number of electrons', 'In shape'], 'They point along the x, y and z axes.'],
  [7, 'What is the maximum number of electrons in one orbital?', ['2', '1', '6', '8'], 'Pauli principle: at most two electrons with opposite spins.'],
  [7, 'What does the Pauli exclusion principle say?', ['An orbital holds at most two electrons with opposite spins', 'Electrons fill the lowest energy orbitals first', 'Equal energy orbitals are filled singly first', 'A shell holds at most 2 · n² electrons'], 'Wolfgang Pauli, 1925. Opposite spins form an electron pair.'],
  [7, 'What does Hund\'s rule say?', ['Equal energy orbitals are first filled singly with parallel spins', 'An orbital holds at most two electrons', 'Electrons fill the highest energy first', 'The outer shell always has 8 electrons'], 'Friedrich Hund, 1925. Electrons pair up only once every equal energy orbital has one.'],
  [7, 'By the Aufbau principle, which subshell fills first?', ['4s before 3d', '3d before 4s', 'Both at the same time', '4p before 4s'], 'Order: … 3p < 4s < 3d < 4p …'],
  [7, 'What is the electron configuration of neon (10 e⁻)?', ['1s² 2s² 2p⁶', '1s² 2s⁸', '1s² 2p⁸', '1s² 2s² 2p⁴ 3s²'], 'An s subshell holds 2 electrons and a p subshell holds 6.'],
  [7, 'What is the electron configuration of lithium (3 e⁻)?', ['1s² 2s¹', '1s³', '1s¹ 2s²', '1s² 2p¹'], '1s fills first, and the third electron goes into 2s.'],
  [7, 'What is the noble gas shorthand for gallium (31 e⁻)?', ['[Ar] 4s² 3d¹⁰ 4p¹', '[Ne] 4s² 3d¹⁰ 4p¹', '[Ar] 4s² 4p¹¹', '[Kr] 4p¹'], 'Argon has 18 electrons; the remaining 13 are written after it.'],
  [7, 'What is the maximum number of electrons in the shell n = 3?', ['18', '8', '9', '32'], '2 · n² = 2 · 9 = 18.'],
  [7, 'How many orbitals does the 2p subshell have?', ['3', '1', '2', '6'], '2p<sub>x</sub>, 2p<sub>y</sub> and 2p<sub>z</sub>.'],
  [7, 'What are valence electrons?', ['Electrons in the outer shell', 'Electrons in the first shell', 'Electrons in the nucleus', 'All electrons in the atom'], 'How full the outer shell is sets the chemical properties of the element.'],
  [7, 'What happens when an electron falls from the excited state back to the ground state?', ['It releases energy as light', 'It absorbs energy from the surroundings', 'It leaves the atom', 'It turns into a proton'], 'The ground state is the most favourable; the electron releases the energy difference as light.'],
].map((q, i) => ({ id: 'q' + (i + 1), ch: q[0], q: q[1], opts: q[2], why: q[3] }));

/* Cards: [chapter, question, answer] */
const CARDS = [
  [1, 'What does chemistry study?', 'The <b>composition, structure and properties of matter</b> and <b>how matter changes</b>. It is a natural science.'],
  [1, 'What is matter?', 'Anything that has <b>mass</b> and <b>volume</b>.'],
  [1, 'Three milestones that started modern chemistry?', '<b>1789</b> law of conservation of mass (Lavoisier)<br><b>1799</b> law of definite proportions (Proust)<br><b>1803–1808</b> atomic theory (Dalton)'],
  [1, 'Mass: kind of quantity, symbol, unit, how it is measured?', 'A <b>base</b> physical quantity, symbol <b>m</b>, base unit <b>kg</b>, measured with a <b>balance</b>.'],
  [1, 'Volume: kind of quantity, symbol, units?', 'A <b>derived</b> quantity, symbol <b>V</b>, units <b>m³, L, mL</b>.'],
  [1, 'List the seven base physical quantities with units.', 'length (m), mass (kg), time (s), electric current (A), temperature (K), amount of substance (mol), luminous intensity (cd)'],
  [1, 'Constant and variable: difference and examples?', 'A <b>constant</b> has a fixed value (mass of an electron, speed of light).<br>A <b>variable</b> changes (temperature, pressure, volume).'],
  [1, 'What does al-kimia mean?', 'Arabic: <b>the art of transformation</b>. Modern chemistry grew out of alchemy.'],

  [2, 'What is GHS?', 'The internationally agreed <b>system for labelling chemicals</b> (Globally Harmonized System).'],
  [2, 'Three groups of hazardous substances?', '<b>1.</b> physical hazards<br><b>2.</b> health hazards<br><b>3.</b> environmental hazards'],
  [2, 'What are H statements?', '<b>Hazard statements</b>. They describe the <b>hazard of the substance</b>. Formerly R phrases (risk).'],
  [2, 'What are P statements?', '<b>Precautionary statements</b>. They describe <b>how to handle the substance</b>. Formerly S phrases.'],
  [2, 'What were H/P statements called before?', '<b>R/S phrases</b>: R (risk) is now H, S is now P.'],

  [3, 'What is toxicology?', 'The study of <b>toxic substances</b> and how they <b>act</b>.'],
  [3, 'Two kinds of poisoning?', '<b>Acute</b> and <b>chronic</b>.'],
  [3, 'Four routes of exposure?', '<b>Oral</b> (swallowing), <b>inhalation</b> (airways), <b>dermal</b> (through the skin), <b>intravenous</b> (into a vein).'],
  [3, 'What is LD₅₀?', 'The <b>median lethal dose</b>: the amount of a substance that kills <b>half</b> of a tested population.'],
  [3, 'Unit of LD₅₀ and what else is stated?', '<b>mg of substance / kg of body mass</b>. The test animal and the route of administration are also stated.'],
  [3, 'LD₅₀(KCN) = 8.5 mg/kg, the mouse has 20 g. Dose?', 'm = 20 g = 0.020 kg<br>x = 8.5 mg/kg · 0.020 kg = <b>0.17 mg KCN</b>'],

  [4, 'What is an atom and what is it made of?', 'The smallest particle with the chemical properties of an element. It has a <b>nucleus</b> (+) and an <b>electron cloud</b> (−).'],
  [4, 'Three subatomic particles and their charges?', '<b>Proton</b> p⁺ (+1), <b>neutron</b> n⁰ (0), <b>electron</b> e⁻ (−1). Protons and neutrons are in the nucleus (nucleons).'],
  [4, 'What is the atomic number Z?', 'The <b>number of protons</b>. In a neutral atom it equals the number of electrons. It uniquely identifies the element.'],
  [4, 'What is the mass number A and how do you get the number of neutrons?', 'A = protons + neutrons. <b>N = A − Z</b>'],
  [4, 'Where is the mass of an atom?', 'Almost all of it is in the <b>nucleus</b>. An electron has about <b>1/1836</b> of the mass of a proton.'],
  [4, 'How big is the nucleus compared with the atom?', 'About <b>20,000 to 100,000 times smaller</b> than the whole atom.'],
  [4, 'What is relative atomic mass A<sub>r</sub>?', 'A number that tells how many times the mass of an atom is greater than <b>1/12 of the mass of a ¹²C atom</b>.'],
  [4, 'Sodium: A = 23, Z = 11. How many p⁺, e⁻ and n⁰?', '<b>11</b> protons, <b>11</b> electrons, <b>12</b> neutrons (23 − 11).'],

  [5, 'What are isotopes?', 'Atoms of the <b>same element</b> that differ in <b>mass number</b> (number of neutrons).'],
  [5, 'Three isotopes of hydrogen?', '<b>Protium</b> ¹H (99.985 %), <b>deuterium</b> ²H (0.015 %), <b>tritium</b> ³H (radioactive).'],
  [5, 'How are isotopes named?', 'By their <b>mass number</b>, for example uranium-235 or oxygen-16.'],
  [5, 'How do you calculate the A<sub>r</sub> of an element from its isotopes?', 'A<sub>r</sub> = fraction₁ · A<sub>r,1</sub> + fraction₂ · A<sub>r,2</sub> + …<br>A weighted average by abundance.'],
  [5, 'How can you tell which isotope dominates?', 'The one whose mass number is <b>closest to the A<sub>r</sub></b> of the element.'],
  [5, 'Do isotopes have different chemical properties?', 'No. Different isotopes have the <b>same chemical properties</b>.'],

  [6, 'What is an ion and how does it form?', 'A particle with an <b>electric charge</b>. It forms when an atom <b>gains or loses electrons</b>.'],
  [6, 'Cation and anion?', '<b>Cation</b>: the atom loses e⁻, the charge is positive (K⁺, Ca²⁺).<br><b>Anion</b>: the atom gains e⁻, the charge is negative (Cl⁻, O²⁻).'],
  [6, 'How are cations named?', 'Element name + the word ion: <b>potassium ion</b>, <b>calcium ion</b>.'],
  [6, 'How are anions named?', 'Stem of the element name + <b>-ide</b>: chloride, oxide, sulfide, nitride, phosphide, hydride ion.'],
  [6, 'Why do we write iron(II) and iron(III) ion?', 'Transition elements form ions with <b>different charges</b> (Fe²⁺, Fe³⁺), so the charge is shown with a Roman numeral.'],
  [6, 'Why don\'t noble gases form ions?', 'They already have a <b>stable electron configuration</b> (an octet).'],
  [6, 'What ions do group VII elements form?', 'They are one outer electron short, so they gain one: charge <b>1−</b>.'],
  [6, 'How many p⁺, n⁰ and e⁻ does ⁴⁰Ca²⁺ (Z = 20) have?', '<b>20</b> protons, <b>20</b> neutrons, <b>18</b> electrons.'],

  [7, 'What is an atomic orbital?', 'The region around the nucleus where an electron is found with <b>95 % probability</b>.'],
  [7, 'Shapes of s and p orbitals?', '<b>s</b>: spherical.<br><b>p</b>: dumbbell-shaped, two lobes. p<sub>x</sub>, p<sub>y</sub>, p<sub>z</sub> differ in orientation.'],
  [7, 'Aufbau principle?', 'Electrons fill the orbitals with the <b>lowest energy</b> first: 1s < 2s < 2p < 3s < 3p < 4s < 3d < 4p …'],
  [7, 'Pauli exclusion principle?', 'An orbital holds <b>at most two electrons</b> with <b>opposite spins</b> (↑↓). That is an electron pair.'],
  [7, 'Hund\'s rule?', 'Equal energy orbitals are first filled <b>singly with parallel spins</b>; only then do electrons pair up.'],
  [7, 'Maximum electrons in shell n?', '<b>2 · n²</b>: 2, 8, 18, 32 for n = 1, 2, 3, 4.'],
  [7, 'What are valence electrons?', 'Electrons in the <b>outer (valence) shell</b>. They set the chemical properties of the element.'],
  [7, 'What is the excited state?', 'The atom absorbs energy and an electron moves to a higher orbital. When it returns to the ground state it <b>releases energy as light</b>.'],
  [7, 'Noble gas shorthand: example for Ga?', '<b>[Ar] 4s² 3d¹⁰ 4p¹</b>. The inner electrons are replaced by the noble gas symbol.'],
].map((c, i) => ({ id: 'c' + (i + 1), ch: c[0], q: c[1], a: c[2] }));

/* Elements 1–36 */
const ELEMENTS = [
  ['H', 'hydrogen', 1], ['He', 'helium', 4], ['Li', 'lithium', 7], ['Be', 'beryllium', 9], ['B', 'boron', 11], ['C', 'carbon', 12],
  ['N', 'nitrogen', 14], ['O', 'oxygen', 16], ['F', 'fluorine', 19], ['Ne', 'neon', 20], ['Na', 'sodium', 23], ['Mg', 'magnesium', 24],
  ['Al', 'aluminium', 27], ['Si', 'silicon', 28], ['P', 'phosphorus', 31], ['S', 'sulfur', 32], ['Cl', 'chlorine', 35], ['Ar', 'argon', 40],
  ['K', 'potassium', 39], ['Ca', 'calcium', 40], ['Sc', 'scandium', 45], ['Ti', 'titanium', 48], ['V', 'vanadium', 51], ['Cr', 'chromium', 52],
  ['Mn', 'manganese', 55], ['Fe', 'iron', 56], ['Co', 'cobalt', 59], ['Ni', 'nickel', 58], ['Cu', 'copper', 63], ['Zn', 'zinc', 64],
  ['Ga', 'gallium', 69], ['Ge', 'germanium', 74], ['As', 'arsenic', 75], ['Se', 'selenium', 80], ['Br', 'bromine', 79], ['Kr', 'krypton', 84],
].map((e, i) => ({ z: i + 1, sym: e[0], name: e[1], a: e[2] }));

const ION_NAMES = {
  H: { 1: 'hydrogen ion', '-1': 'hydride ion' }, Li: { 1: 'lithium ion' }, Na: { 1: 'sodium ion' }, K: { 1: 'potassium ion' },
  Mg: { 2: 'magnesium ion' }, Ca: { 2: 'calcium ion' }, Al: { 3: 'aluminium ion' },
  N: { '-3': 'nitride ion' }, O: { '-2': 'oxide ion' }, F: { '-1': 'fluoride ion' },
  P: { '-3': 'phosphide ion' }, S: { '-2': 'sulfide ion' }, Cl: { '-1': 'chloride ion' },
};
