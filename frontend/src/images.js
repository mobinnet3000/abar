// Reliable Unsplash solar/energy imagery (direct CDN URLs with sizing params)
const U = (id, w = 800) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const IMAGES = {
  heroSolar: U('1509391366360-2e959784a276', 1400),      // solar farm at sunset
  solarField: U('1508514177221-188b1cf16e9d', 1000),     // large solar panels
  solarRoof: U('1613665813446-82a78c468a1d', 800),       // rooftop solar
  solarInstall: U('1466611653911-95081537e5b7', 800),    // solar install
  solarPanels: U('1497440001374-f26997328c1b', 800),     // panels rows
  windSolar: U('1548337138-e87d889cc369', 800),          // renewable energy
  battery: U('1620714223084-8fcacc6dfd8d', 800),         // battery storage
  hybrid: U('1591866543000-4c1d3a1f5f97', 800),          // energy systems
  largeScale: U('1559302504-64aae6ca6b6d', 1000),        // large solar plant
  geotech: U('1581094794329-c8112a89af12', 800),         // engineering/testing
  concrete: U('1503387762-59deb21b2f88', 800),           // construction/concrete
  engineer: U('1581091226825-a6a2a5aee158', 800),        // engineer working
  team1: U('1560250097-0b93528c311a', 400),              // portrait
  team2: U('1573497019940-1c28c88b4f3e', 400),           // portrait
  team3: U('1519085360753-af0119f7cbe7', 400),           // portrait
  blogSolar: U('1545209463-e2825498edbf', 700),          // solar guide
  blogRoi: U('1554224155-6726b3ff858f', 700),            // finance/roi
  blogGeo: U('1590496793929-36417d3117de', 700),         // geotech
  aboutCompany: U('1497435334941-8c899ee9e8e9', 1000),   // solar company
  ctaSolar: U('1595437193398-f24279553f4f', 1200),       // solar cta
}

export default IMAGES
