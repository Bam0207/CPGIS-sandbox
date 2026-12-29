---
hide:
  - toc
  - navigation
---

# Topic 1: What is GIS? Why is GIS Important?

Geographic Information Systems (GIS) are powerful tools that allow us to capture, store, analyze, and visualize spatial data. But what exactly *is* GIS, and why has it become so essential in our modern world?

??? abstract "Learning objectives"
    By the end of this topic, you should be able to:

    - Define what a Geographic Information System is
    - Identify the key components of a GIS
    - Explain why GIS is important across various disciplines
    - Recognize GIS applications in everyday life
    - Understand basic spatial thinking concepts

<div class="lesson" data-topic="1" data-finish="index.html" markdown>

<section class="lesson-step" data-step="Where?" markdown>

## What is Geographic Information Systems?

<div class="admonition definition" markdown>
<p class="admonition-title">Definition</p>

**Geographic Information System (GIS)** is a computer-based system designed to capture, store, manipulate, analyze, manage, and visualize all types of geographical or spatial data.

</div>

At its core, GIS answers one fundamental question: **"Where?"**

- Where are things located?
- Where should we build this facility?
- Where is the disease spreading?
- Where are the resources we need?

<figure markdown>
  ![Five stacked map layers of the same area: places, roads, water, elevation and land cover](../images/topic-images/topic-01/gis-layers.svg){ width="480" }
  <figcaption>A GIS stores each kind of information as its own layer. Stacking the layers shows how they relate.</figcaption>
</figure>

#### The Power of "Where" { .look-h3 }

Many of the world's most pressing challenges have a geographic component:

<div class="grid cards" markdown>

-   🌡️ **Climate Change**

    Tracking temperature changes, sea level rise, habitat loss

-   🏥 **Public Health**

    Disease mapping, healthcare accessibility, pandemic response

-   🏙️ **Urban Planning**

    Land use optimization, transportation networks, zoning

-   🌾 **Agriculture**

    Precision farming, yield prediction, soil mapping

-   🔥 **Emergency Response**

    Disaster management, evacuation routes, resource allocation

-   🌲 **Conservation**

    Habitat monitoring, biodiversity tracking, protected areas

</div>

<div class="quiz" data-answer="2" markdown>
<p class="quiz-q">Which of these is a question GIS is built to answer?</p>

- What year was this photo taken?
- Where is the disease spreading?
- How many pages is this report?

<p class="quiz-why">GIS is built around location. A disease spreading is about where cases are and how they move across space.</p>
</div>

</section>

<section class="lesson-step" data-step="Five components" markdown>

## The Five Components of GIS

A complete GIS consists of five key components working together:

<div class="ring" data-title="GIS" markdown>

<div class="ring-part" data-icon="🗄️" markdown>

#### Data { .look-h3 }

The foundation of GIS - spatial and attribute information about features on Earth:

- **Spatial data**: Locations, shapes, and relationships (where things are)
- **Attribute data**: Characteristics and properties (what things are)

</div>

<div class="ring-part" data-icon="👥" markdown>

#### People { .look-h3 }

GIS specialists, analysts, developers, and users who:

- Design GIS applications
- Manage spatial databases
- Perform spatial analysis
- Make decisions based on GIS outputs

</div>

<div class="ring-part" data-icon="⚙️" markdown>

#### Methods { .look-h3 }

Procedures and workflows for:

- Data collection and processing
- Spatial analysis techniques
- Cartographic design principles
- Quality control and validation

</div>

<div class="ring-part" data-icon="💻" markdown>

#### Hardware { .look-h3 }

Physical computing equipment:

- Desktop computers and workstations
- Servers for data storage and processing
- GPS receivers and field devices
- Drones and satellite platforms
- Mobile devices

</div>

<div class="ring-part" data-icon="📦" markdown>

#### Software { .look-h3 }

Applications that provide GIS functionality:

- Desktop GIS (ArcGIS Pro, QGIS)
- Web GIS (ArcGIS Online, Google Earth Engine)
- Programming libraries (GDAL, Shapely, GeoPandas)
- Database management systems (PostgreSQL/PostGIS)

</div>

</div>

<script src="../assets/ring.js"></script>

!!! tip "All Five Components Required"
    A true GIS requires all five components. Software alone is not GIS - you need data, trained people, proper methods, and hardware to create a functional system.

<div class="quiz" data-answer="2" markdown>
<p class="quiz-q">A field crew collects points with GPS receivers. The receivers are which component?</p>

- Data
- Hardware
- Methods
- Software

<p class="quiz-why">GPS receivers are physical equipment, so they are hardware. The points they record become data.</p>
</div>

</section>

<section class="lesson-step" data-step="Why it matters" markdown>

## Why is GIS Important?

<figure markdown>
  ![Animated world map showing snow cover and vegetation changing from January to December](../images/topic-images/topic-01/earth-seasons-nasa.gif){ width="640" }
  <figcaption>GIS helps us monitor our planet. Watch the snow and vegetation change through the year. Imagery: <a href="https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/">NASA Blue Marble: Next Generation</a>.</figcaption>
</figure>

#### GIS in Everyday Life { .look-h3 }

You interact with GIS more than you might think:

<div class="grid cards" markdown>

-   🗺️ **Navigation**
    
    Google Maps, Waze, GPS devices use GIS to route you efficiently

-   🌤️ **Weather**
    
    Forecasts combine GIS with meteorological data

-   🏡 **Real Estate**
    
    Zillow and Redfin use GIS for property searches and valuations

-   🚗 **Ride Sharing**
    
    Uber/Lyft optimize routes and match drivers to riders

-   📦 **Delivery**
    
    Amazon and FedEx use GIS for logistics and tracking

-   🚨 **Emergency Services**
    
    911 systems use GIS to dispatch help quickly

</div>

#### GIS Across Disciplines { .look-h3 }

GIS tools can be incorporated into nearly every discipline in some way. While the four fields below are some of the most common users of GIS, these technologies also have the potential to streamline data sharing across agencies, scales, and sectors.

<div class="grid" markdown>

!!! topic-box ""

    #### Environmental Science { .look-h3 }

    - Habitat modeling and species distribution
    - Water quality monitoring
    - Climate change impacts
    - Forest inventory and change detection

!!! topic-box ""

    #### Public Health { .look-h3 }

    - Disease outbreak tracking (COVID-19, Ebola)
    - Healthcare accessibility analysis
    - Environmental health risk assessment
    - Social determinants of health mapping

!!! topic-box ""

    #### Business & Marketing { .look-h3 }

    - Site selection for new stores
    - Customer demographic analysis
    - Delivery route optimization
    - Market penetration studies

!!! topic-box ""

    #### Natural Resources { .look-h3 }

    - Timber harvest planning
    - Wildlife corridor identification
    - Watershed management
    - Agricultural yield optimization

</div>

!!! question "Think About It"
    What field are you studying or interested in? Think of one question in that field that depends on *where* something happens. How could GIS help answer it?

#### GIS in Action { .look-h3 }

<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>

<div id="map" style="height: 400px; margin: 20px 0;"></div>

<script>
// Initialize map
var map = L.map('map').setView([37.0902, -95.7129], 4);

// Add basemap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
}).addTo(map);

// Add sample markers for GIS applications
var applications = [
    {
        coords: [37.7749, -122.4194],
        title: "San Francisco",
        description: "Urban Planning: Smart city initiatives use GIS for traffic management and public services"
    },
    {
        coords: [28.5383, -81.3792],
        title: "Florida",
        description: "Emergency Management: Hurricane tracking and evacuation route planning"
    },
    {
        coords: [44.9778, -93.2650],
        title: "Minneapolis",
        description: "Public Health: GIS used to analyze food desert accessibility"
    },
    {
        coords: [40.7128, -74.0060],
        title: "New York",
        description: "Real Estate: Property valuation and market analysis with spatial data"
    }
];

applications.forEach(function(app) {
    L.marker(app.coords)
        .bindPopup("<b>" + app.title + "</b><br>" + app.description)
        .bindTooltip(app.title, {permanent: true, direction: 'right', offset: [10, 0] })
        .addTo(map);
});
</script>

*Click on the markers to see GIS applications in different cities*

<div class="quiz" data-answer="2" markdown>
<p class="quiz-q">Mapping evacuation routes before a wildfire is an example of GIS in which field?</p>

- Agriculture
- Emergency response
- Real estate

<p class="quiz-why">Evacuation routes are planned so people can get out safely when disaster strikes: emergency response.</p>
</div>

</section>

<section class="lesson-step" data-step="Spatial thinking" markdown>

## Fundamental Spatial Concepts

Three fundamental ways we describe geography:

<div class="pic-cards">
<figure class="pic-card"><img src="../images/topic-images/topic-01/icon-location.svg" alt=""><strong>Location</strong><p>Where something is. <b>Absolute</b>: exact coordinates (34.0522° N, 118.2437° W). <b>Relative</b>: "near downtown", "west of the river".</p></figure>
<figure class="pic-card"><img src="../images/topic-images/topic-01/icon-direction.svg" alt=""><strong>Direction</strong><p>Which way. Cardinal directions (N, S, E, W), bearings from 0 to 360°, or "towards the coast".</p></figure>
<figure class="pic-card"><img src="../images/topic-images/topic-01/icon-space.svg" alt=""><strong>Space</strong><p>How far and how much: distances between features, the area of regions, extent and scale.</p></figure>
</div>

#### The Geographic Perspective { .look-h3 }

Thinking geographically means:

<div class="grid cards" markdown>

-   **Recognizing patterns** in the distribution of phenomena
-   **Understanding relationships** between features and their environment
-   **Analyzing processes** that operate across space
-   **Making predictions** about future spatial patterns

</div>

!!! example "Example: Coffee Shop Location"
    Choosing where to open a coffee shop requires geographic thinking:
    
    - **Location**: Where are potential customers? (demographics)
    - **Direction**: How do people travel? (commute patterns)
    - **Space**: What area can the shop serve? (drive time zones)
    - **Competition**: Where are other coffee shops? (proximity analysis)
    - **Context**: What else is nearby? (complementary businesses)

<div class="quiz" data-answer="3" markdown>
<p class="quiz-q">A city wants to know whether its parks are within a 10-minute walk of most homes. Which spatial concept is this mostly about?</p>

- Direction
- Absolute location
- Space (distance and area)

<p class="quiz-why">Walking time to a park is about distance and the area each park serves, which is space.</p>
</div>

</section>

<section class="lesson-step" data-step="History" markdown>

## Brief History of GIS

<p>Scroll, swipe or tap a year to travel through time.</p>
<div class="tl-scroll">
<figure class="tl-card" data-year="1854"><img src="../images/topic-images/topic-01/snow-cholera-map-1854.png" alt="John Snow's 1854 cholera map of London" loading="lazy"><figcaption><strong>1854</strong>John Snow maps cholera deaths in London. They cluster around the Broad Street pump, pointing to contaminated water: an early example of disease mapping.<small>Public domain, via <a href="https://commons.wikimedia.org/wiki/File:Snow-cholera-map-1.jpg">Wikimedia Commons</a>.</small></figcaption></figure>
<figure class="tl-card" data-year="1960s"><img src="../images/topic-images/topic-01/timeline-1960s.svg" alt="Room-sized computers printing a map" loading="lazy"><figcaption><strong>1960s</strong>Computer mapping begins at Harvard, and Canada builds the first operational GIS (CGIS) to inventory its land.</figcaption></figure>
<figure class="tl-card" data-year="1980s"><img src="../images/topic-images/topic-01/timeline-1980s.svg" alt="A desktop computer showing a map" loading="lazy"><figcaption><strong>1980s</strong>Desktop GIS arrives (ArcInfo, GRASS). Mapping moves from huge machines onto office computers.</figcaption></figure>
<figure class="tl-card" data-year="1990s"><img src="../images/topic-images/topic-01/timeline-1990s.svg" alt="A handheld GPS receiver and a satellite" loading="lazy"><figcaption><strong>1990s</strong>GPS becomes publicly available, so anyone can record exact locations in the field.</figcaption></figure>
<figure class="tl-card" data-year="2000s"><img src="../images/topic-images/topic-01/timeline-2000s.svg" alt="A web browser showing a map with a pin" loading="lazy"><figcaption><strong>2000s</strong>Google Maps changes web mapping. Maps become something everyone uses every day.</figcaption></figure>
<figure class="tl-card" data-year="2010s"><img src="../images/topic-images/topic-01/timeline-2010s.svg" alt="A phone map syncing to the cloud" loading="lazy"><figcaption><strong>2010s</strong>Cloud GIS and mobile mapping take off. Data is collected and shared from phones in real time.</figcaption></figure>
<figure class="tl-card" data-year="2020s"><img src="../images/topic-images/topic-01/timeline-2020s.svg" alt="Satellites scanning the land below" loading="lazy"><figcaption><strong>2020s</strong>AI and machine learning meet huge streams of satellite data for near real-time analysis.</figcaption></figure>
</div>

<div class="quiz" data-answer="1" markdown>
<p class="quiz-q">What did John Snow's 1854 map help show?</p>

- That cholera deaths clustered around one water pump
- That cholera spread through the air
- That London's roads were too crowded

<p class="quiz-why">The deaths clustered around the Broad Street pump, which pointed to contaminated water as the cause.</p>
</div>

</section>

<section class="lesson-step" data-step="Kinds of questions" markdown>

## Types of Geographic Questions

GIS helps answer five fundamental types of questions:

<div class="pic-cards">
<figure class="pic-card"><img src="../images/topic-images/topic-01/icon-q-location.svg" alt=""><strong>1. Location</strong><p>What is at this location?<em>What land cover is at these coordinates?</em></p></figure>
<figure class="pic-card"><img src="../images/topic-images/topic-01/icon-q-condition.svg" alt=""><strong>2. Condition</strong><p>Where does X exist?<em>Where are all the wetlands in this county?</em></p></figure>
<figure class="pic-card"><img src="../images/topic-images/topic-01/icon-q-trend.svg" alt=""><strong>3. Trend</strong><p>What has changed over time?<em>How has urban sprawl changed over 20 years?</em></p></figure>
<figure class="pic-card"><img src="../images/topic-images/topic-01/icon-q-pattern.svg" alt=""><strong>4. Pattern</strong><p>What spatial patterns exist?<em>Are crimes clustered near certain features?</em></p></figure>
<figure class="pic-card"><img src="../images/topic-images/topic-01/icon-q-modeling.svg" alt=""><strong>5. Modeling</strong><p>What if?<em>What would flood if sea level rose 2 meters?</em></p></figure>
</div>

<figure markdown>
  ![Animated satellite images of the Aral Sea shrinking from 2000 to 2011](../images/topic-images/topic-01/aral-sea-2000-2011-nasa.gif){ width="480" }
  <figcaption>The Aral Sea shrinking from 2000 to 2011. The thin black line is the approximate 1960 shoreline. Images: <a href="https://science.nasa.gov/earth/earth-observatory/world-of-change/aral-sea/">NASA Earth Observatory</a>.</figcaption>
</figure>

<div class="quiz" data-answer="3" markdown>
<p class="quiz-q">"Are crime reports clustered near certain features?" is which kind of question?</p>

- Location
- Trend
- Pattern
- Modeling

<p class="quiz-why">Clustering is about how things are arranged across space, so it is a pattern question.</p>
</div>

</section>

<section class="lesson-step" data-step="Wrap-up" markdown>

## Career Opportunities in GIS

GIS skills are in high demand across many sectors:

<div class="grid cards" markdown>

-   🏛️ **Government**

    Urban planning, environmental protection. *GIS Analyst, Cartographer*

-   🏢 **Private Sector**

    Tech companies, consulting, engineering. *GIS Developer, Spatial Data Scientist*

-   🎓 **Academia**

    Research, education. *Research Scientist, Professor*

-   🌳 **Non-profit**

    Conservation, international development. *GIS Specialist, Program Manager*

-   🚀 **Emerging Fields**

    Autonomous vehicles, drone mapping, AR/VR. *Geospatial Engineer, UAV Analyst*

</div>

**Average Salary Range**: $50,000 - $100,000+ (varies by experience and specialization)

## Key Takeaways

<div class="admonition success" markdown>
<p class="admonition-title">✅ Remember These Points</p>

1. **GIS is more than software** - it's a system of data, people, methods, hardware, and software
2. **"Where?" is the fundamental question** - geography matters for most decisions
3. **GIS is everywhere** - you use it daily without realizing it
4. **Spatial thinking is powerful** - the geographic perspective reveals patterns and relationships
5. **GIS skills are valuable** - high demand across many industries

</div>

<div class="quiz" data-answer="2" markdown>
<p class="quiz-q">True or false: a GIS is just mapping software.</p>

- True
- False

<p class="quiz-why">False. Software is one of five components, alongside data, people, methods and hardware.</p>
</div>

#### Further Reading { .look-h3 }

- [ESRI: What is GIS?](https://www.esri.com/en-us/what-is-gis/overview)
- [USGS: What is a Geographic Information System?](https://www.usgs.gov/faqs/what-geographic-information-system-gis)
- Watch: [What is GIS? (YouTube)](https://www.youtube.com/watch?v=YSuRw6-kVuY)

## Lab Exercise

!!! lab "Lab 1: Creating Your First Map"
    In [Lab 1](../labs/lab01.md), you'll:
    
    - Install and explore GIS software (QGIS or ArcGIS Pro)
    - Load your first spatial dataset
    - Navigate the map interface
    - Create and export a simple map
    
    **Time Required**: 2-3 hours
    
    [:octicons-arrow-right-24: Go to Lab 1](../labs/lab01.md)

<div class="review-quiz" data-title="Review Topic 1: What is GIS?" markdown>

<div class="quiz" data-answer="3" markdown>
<p class="quiz-q">Which of these is <em>not</em> one of the five components of a GIS?</p>

- Data
- People
- The internet
- Methods

<p class="quiz-why">The five components are data, people, methods, hardware and software. The internet is useful but not one of them.</p>
</div>

<div class="quiz" data-answer="2" markdown>
<p class="quiz-q">34.0522° N, 118.2437° W is an example of…</p>

- Relative location
- Absolute location
- Direction

<p class="quiz-why">Exact coordinates give an absolute location. "Near downtown" would be relative.</p>
</div>

<div class="quiz" data-answer="2" markdown>
<p class="quiz-q">"How much has the Aral Sea shrunk since 2000?" is which kind of geographic question?</p>

- Location
- Trend
- Modeling

<p class="quiz-why">It asks what changed over time, so it is a trend question.</p>
</div>

<div class="quiz" data-answer="2" markdown>
<p class="quiz-q">What was the first operational GIS?</p>

- Google Maps
- The Canada Geographic Information System (CGIS)
- ArcInfo

<p class="quiz-why">Canada built CGIS in the 1960s to inventory its land. ArcInfo came in the 1980s and Google Maps in the 2000s.</p>
</div>

<div class="quiz" data-answer="3" markdown>
<p class="quiz-q">"What would flood if sea level rose 2 meters?" is which kind of question?</p>

- Pattern
- Condition
- Modeling

<p class="quiz-why">A "what if" scenario is a modeling question.</p>
</div>

<div class="quiz" data-answer="2" markdown>
<p class="quiz-q">Which best describes thinking geographically?</p>

- Memorizing place names
- Looking for patterns and relationships across space
- Drawing maps by hand

<p class="quiz-why">The geographic perspective is about patterns, relationships and processes across space.</p>
</div>

</div>

</section>

</div>
