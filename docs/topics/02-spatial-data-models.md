---
hide:
  - toc
  - navigation
---

# Topic 2: Spatial Data Models and Formats

Now that you understand what GIS is, it's time to learn how spatial information is represented and stored in a GIS. Understanding spatial data formats is fundamental to everything else you'll do with GIS!

??? abstract "Learning objectives"
    By the end of this topic, you should be able to:

    - Distinguish between vector and raster data models
    - Understand when to use discrete vs. continuous representations
    - Identify the three vector geometry types: points, lines, and polygons
    - Explain what attribute tables are and how they link to spatial features
    - Recognize common spatial data formats and their uses

<div class="lesson" data-topic="2" data-finish="index.html" markdown>

<section class="lesson-step" data-step="Two models" markdown>

## Two Fundamental Data Models

To represent the Real World in GIS, we must abstract our buildings, roads, environments, and topography into data formats that can be understood by a computer. 

![Representing the Real World](../images/topic-images/topic-02/representing-the-real-world.png)

GIS uses two primary data models to represent data:

<div class="grid" markdown>

!!! topic-box ""

    #### 1. Vector Data { .look-h3 }

    Discrete features with defined boundaries

    - Distinct objects, or **features** are represented with exact locations and shapes
    - Can add attributes to categorize each feature
    - Examples: buildings, roads, or administrative boundaries

!!! topic-box ""

    #### 2. Raster Data { .look-h3 }

    Continuous surfaces as a grid of cells

    - Data is split into **cells** that each have a value
    - Ideal for representing conditions across a large area
    - Examples: elevation, temperature, or rainfall

</div>

Think of it this way:

- **Vector** = Drawing with pens to create precise lines and points
- **Raster** = A tile mosaic with different shades and hues

!!! tip "Test your Knowledge"
    In the image below, **Which data format do each of the layers use?**

    ![Representing the Real World with Customers, streets, parcels, elevation, and land usage](../images/topic-images/topic-02/representing-the-real-world.png){ width=250 align=left}

    | Layer | Data Type|
    |-------|----------|
    | Customers | Vector (point) |
    | Streets | Vector (line or polygon) |
    | Parcels | Vector (polygon) |
    | Elevation | Raster (continuous) |
    | Land Usage | Raster (discrete) |

<div class="quiz" data-answer="1" markdown>
<p class="quiz-q">Which data model stores the world as a grid of cells?</p>

- Raster
- Vector
- Attribute table

<p class="quiz-why">Raster data divides space into a grid of equal cells, each holding a value.</p>
</div>

</section>

<section class="lesson-step" data-step="Vector" markdown>

## Vector Data Model

Vector data represents geographic features using [**geometric primitives**](https://en.wikipedia.org/wiki/Geometric_primitive): points, lines, and polygons. Each feature in a vector dataset can be categorized using **attributes** to add information about the qualities of each shape.

![Vector Geometry Types](../images/topic-images/topic-02/vector-geometry-types.png){width=300}

**File formats:** .gpkg, .geojson, .dwg, .kml, .shp(.shx, .dbf, .prj, etc.)

#### Vector Geometry { .look-h3 }

Vector Data is Represented with 3 main geometry types:

**1. Points:** Represent discrete locations with X, Y (and sometimes Z) coordinates.

**2. Lines:** Sequences of connected points forming paths or linear features. 

**3. Polygons:** Closed shapes representing areas, defined by connected lines.

!!! topic-box ""

    #### Points { .look-h3 }

    **Used for:**

    - Sampling locations
    - GPS waypoints
    - Trees in an inventory
    - Fire hydrants
    - Weather stations

    **Real World Point Data**

    A dataset of coffee shops on Yelp where each point has:

    - **Geometry**: Latitude/Longitude coordinates for each shop location
    - **Attributes**: Shop name, hours, rating, price level

!!! topic-box ""

    #### Lines { .look-h3 }

    Sequences of connected points forming paths or linear features.

    **Use Cases:**

    - Roads and highways
    - Rivers and streams
    - Power lines
    - Trails
    - Political boundaries (when shown as lines)

    **Real World Line Data**

    A roads dataset for google maps where each line has:

    - **Geometry**: Series of coordinate pairs forming the road centerline
    - **Attributes**: Road name, speed limit, number of lanes, surface type

!!! topic-box ""

    #### Polygons { .look-h3 }

    Closed shapes representing areas, defined by connected lines.

    **Use Cases:**

    - Parcel boundaries
    - Lakes and water bodies
    - Census Tracts
    - Land use zones
    - Building footprints
    - Administrative boundaries 

    **Real World Polygon Data**

    A land parcels dataset where each polygon has:

    - **Geometry**: Coordinates defining the property boundary of each parcel
    - **Attributes**: Parcel ID, owner, area, zoning, assessed value

<div class="quiz" data-answer="2" markdown>
<p class="quiz-q">A river drawn as a series of connected vertices is which vector geometry?</p>

- Polygon
- Line
- Point

<p class="quiz-why">Lines connect vertices in order, which suits rivers, roads and trails.</p>
</div>

</section>

<section class="lesson-step" data-step="Raster" markdown>

## Raster Data Model

Raster data divides space into a regular **grid of cells (pixels)**, where each cell contains a value.

![Raster Data Representation](../images/topic-images/topic-02/raster-data-representations.png)

**File Formats:** .tiff, .tif, .bmp, etc.

!!! topic-box ""

    #### Key Raster Concepts { .look-h3 }

    **Cell Size (Spatial Resolution)**

    The ground area covered by one pixel
    *Examples: 30m (Landsat), 10m (Sentinel), 1m (lidar)*

    **Extent**

    The geographic area covered by the entire grid

    **Value/DN (Digital Number)**

    The data stored in each cell
    *Could represent elevation, temperature, reflectance, land cover class, etc.*

    ![Key Raster Concepts](../images/topic-images/topic-02/key-raster-concepts.png)

#### Raster Data Types { .look-h3 }

Raster data can either represent **continuous or discrete** phenomena.

For example, the picture below shows a map of the NDVI or Normalized difference vegetation index of LA County. The more red an area is, the more living vegetation was detected there at the time the image was captured.

![NDVI Example](../images/topic-images/topic-02/NDVI-example.png)

In this case, the raster represents a continuous data type, because each pixel is more or less red depending on how much vegetation is present.

**Raster Data Storage Formats**

| Type | Description | Discrete or Continuous |Example | 
|------|-------------|-----------|---------|
| **Integer** | Whole numbers only | Discrete |Soil Types, Land cover classes (1=forest, 2=water, etc.) |
| **Float** | Decimal numbers | Continuous | Elevation, Temperature, Soil pH |
| **Binary** | 0 or 1 only | Discrete | Burned area (0=unburned, 1=burned) |

<div class="quiz" data-answer="2" markdown>
<p class="quiz-q">What does a raster's spatial resolution describe?</p>

- How many colors it can show
- The ground size each cell covers
- The number of attribute fields

<p class="quiz-why">A 30 m raster has cells that each cover 30 m × 30 m on the ground.</p>
</div>

</section>

<section class="lesson-step" data-step="Vector or raster?" markdown>

## Vector vs. Raster: When to Use Each?

![When to Use Each](../images/topic-images/topic-02/when-to-use-each.png)

| Aspect | Vector | Raster |
|---|---|---|
| **Best For** | Discrete features with clear boundaries | Continuous phenomena and surfaces |
| **Precision** | Exact locations and shapes | Limited by cell size |
| **File Size** | Generally smaller (for simple features) | Can be very large (high resolution) |
| **Analysis** | Better for topology and networks | Better for surface analysis and modeling |
| **Examples** | Roads, parcels, administrative boundaries | Elevation, satellite imagery, climate surfaces |
| **Editing** | Individual features easily edited | Must edit cell by cell |

!!! tip "You Can Convert Between Models"
    - **Vector → Raster**: "Rasterizing" - assigns cell values based on vector attributes
    - **Raster → Vector**: "Vectorizing" - creates features from cell patterns

    ![Converting between Raster and Vector](../images/topic-images/topic-02/vector-to-raster-conversion.png)

    Each time you convert between raster and vector, some data will be lost. You must use your judgement to weigh the trade-offs!

<div class="quiz" data-answer="1" markdown>
<p class="quiz-q">Which model is the better fit for property parcel boundaries?</p>

- Vector
- Raster

<p class="quiz-why">Parcels are discrete features with sharp edges, which vector polygons represent precisely.</p>
</div>

</section>

<section class="lesson-step" data-step="Attributes" markdown>

## Attribute Tables

Both vector and raster data can have associated **attribute data** - information about each feature beyond just location.

#### Vector Attribute Tables { .look-h3 }

Each row = one feature (point, line, or polygon)

Each column = one attribute

**Example: City Points Attribute Table**

| OBJECTID | CITY_NAME | STATE | POPULATION | MEDIAN_INCOME |
|----------|-----------|-------|------------|---------------|
| 1 | San Luis Obispo | CA | 47,063 | $71,317 |
| 2 | Santa Barbara | CA | 91,364 | $76,917 |
| 3 | Monterey | CA | 28,575 | $68,456 |

#### Common Field (Column) Types { .look-h3 }

| Data Type | Description | Example Values |
|-----------|-------------|----------------|
| **Text/String** | Letters and characters | "Oak Street", "Residential" |
| **Integer** | Whole numbers | 42, -17, 1000 |
| **Float/Double** | Decimal numbers | 3.14159, -122.4567 |
| **Date** | Date/time values | 2025-03-15, 14:30:00 |
| **Boolean** | True/False | True, False, 1, 0 |

#### Raster Attribute Tables (RATs) { .look-h3 }

For **categorical rasters**, each unique value can have attributes:

| VALUE | LAND_COVER | DESCRIPTION | COLOR |
|-------|------------|-------------|-------|
| 1 | Forest | Evergreen forest | Dark green |
| 2 | Grassland | Open grassland | Light green |
| 3 | Urban | Developed areas | Gray |
| 4 | Water | Water bodies | Blue |

<div class="quiz" data-answer="1" markdown>
<p class="quiz-q">In an attribute table, each row represents…</p>

- One feature
- One field
- One map layer

<p class="quiz-why">Rows are features and columns are fields (attributes).</p>
</div>

</section>

<section class="lesson-step" data-step="Storage" markdown>

## Data Storage Concepts

#### Single File vs. Multiple Files { .look-h3 }

When saving data, many file formats save vector features layers and raster layers as one file. It is best to use these file formats, but you may run into shapefiles that require 5 different files to work properly.

| File Structure | Format | Extension(s) | Layer Type |
|---|---|---|---|
| Single File | GeoPackage | `.gpkg` | Vector |
| Single File | GeoTIFF | `.tif` | Raster |
| Single File | GeoJSON | `.geojson` | Vector |
| Single File | File Geodatabase | `.gdb` (folder) | Vector & Raster |
| Multiple Files | Shapefile | `.shp`, `.shx`, `.dbf`, `.prj` (minimum) | Vector |
| Multiple Files | ERDAS Imagine | `.img` + `.ige` (auxiliary) | Raster |

!!! warning "Note for Shapefiles"
    It is important to know that Shapefiles require 4 or more separate files to open in GIS. You will need to keep all 4 of those files together to avoid errors.

#### Compression { .look-h3 }

Raster data can be **compressed** to reduce file size:

- **Lossless**: Perfect quality preserved (LZW, Deflate)
- **Lossy**: Some quality lost (JPEG, JPEG2000)

For analysis, always use lossless compression!

#### Metadata: Data About Data { .look-h3 }

**Metadata** describes your spatial data:

- **What**: Content description
- **When**: Creation/modification dates
- **Who**: Author/organization
- **Where**: Geographic extent
- **Why**: Purpose and use
- **How**: Collection methods, accuracy

Good metadata is essential for:

- Understanding data limitations
- Proper use of data
- Reproducibility
- Sharing with others

<div class="quiz" data-answer="2" markdown>
<p class="quiz-q">A shapefile is really…</p>

- A raster image format
- A set of files with the same name (.shp, .shx, .dbf…)
- A single file

<p class="quiz-why">A shapefile needs several companion files kept together to work.</p>
</div>

</section>

<section class="lesson-step" data-step="Discrete or continuous" markdown>

## Discrete vs. Continuous Phenomena

Understanding whether your data represents **discrete** or **continuous** phenomena helps you choose the right model:

<div class="grid" markdown>

!!! topic-box ""

    #### Discrete Phenomena { .look-h3 }

    **Definition**: Features with defined boundaries and distinct identities

    **Examples:**

    - Buildings
    - Roads
    - Political boundaries
    - Soil types (categorical)

    **Best Model**: Usually **vector**

!!! topic-box ""

    #### Continuous Phenomena { .look-h3 }

    **Definition**: Features that vary smoothly across space without clear boundaries

    **Examples:**

    - Elevation
    - Temperature
    - Air pollution
    - Rainfall

    **Best Model**: Usually **raster**

</div>

#### The Gray Area { .look-h3 }

Some phenomena can be represented either way:

- **Population density**: Raster surface OR census polygons with density values
- **Vegetation**: Categorical raster OR vegetation polygon types
- **Temperature**: Point measurements (vector) OR interpolated surface (raster)

!!! tip "Choice Depends On..."
    - Your analysis goals
    - Available data
    - Required precision
    - Computational resources

<div class="quiz" data-answer="2" markdown>
<p class="quiz-q">Temperature across a region is best described as…</p>

- Discrete
- Continuous

<p class="quiz-why">Temperature changes gradually everywhere, so it is a continuous phenomenon.</p>
</div>

</section>

<section class="lesson-step" data-step="Wrap-up" markdown>

## Key Takeaways

<div class="admonition success" markdown>
<p class="admonition-title"> Remember These Points</p>

1. **Two data models**: Vector (discrete features) and Raster (grid cells)
2. **Three vector types**: Points, lines, polygons - each suited for different features
3. **Attribute tables link** descriptive data to spatial features
4. **Choose the right format**: GeoPackage for vector, GeoTIFF for raster
5. **Avoid shapefiles**: Use modern formats like GeoPackage
6. **Discrete vs. continuous**: Helps you pick the right data model

</div>

## Further Reading

- [QGIS Documentation: Vector Data](https://docs.qgis.org/3.28/en/docs/gentle_gis_introduction/vector_data.html)
- [QGIS Documentation: Raster Data](https://docs.qgis.org/3.28/en/docs/gentle_gis_introduction/raster_data.html)
- ESRI: [Vector vs Raster Data](https://www.esri.com/arcgis-blog/products/product/imagery/raster-data-vs-vector-data-in-gis/)

## Lab Exercise

!!! lab "Lab 2: Exploring Vector Data and Attribute Tables"
    In [Lab 2](../labs/lab02.md), you'll:

    - Load different types of vector data (points, lines, polygons)
    - Explore attribute tables
    - Perform basic feature selection and queries
    - Add and edit attribute fields
    - Experiment with symbology based on attributes

    **Time Required**: 2-3 hours

    [:fontawesome-solid-download: Download Lab 2 data (.zip, 603 KB)](../data/lab-02/SPR_data.zip){ .md-button download="SPR_data.zip" }

    Vector layers from Cal Poly's Swanton Pacific Ranch, including land use, soils, streams, and parcels.

    [:octicons-arrow-right-24: Go to Lab 2](../labs/lab02.md)

<div class="review-quiz" data-title="Review Topic 2: Spatial Data Models and Formats" markdown>

<div class="quiz" data-answer="2" markdown>
<p class="quiz-q">Which geometry type would you use for city locations on a world map?</p>

- Polygon
- Point
- Line

<p class="quiz-why">At world scale a city is a single location, so a point works best.</p>
</div>

<div class="quiz" data-answer="2" markdown>
<p class="quiz-q">A satellite image is an example of which data model?</p>

- Vector
- Raster

<p class="quiz-why">Imagery is stored as a grid of pixels (cells).</p>
</div>

<div class="quiz" data-answer="1" markdown>
<p class="quiz-q">Land cover classes like forest, water and urban stored in a grid make a…</p>

- Discrete (categorical) raster
- Set of vector lines
- Continuous raster

<p class="quiz-why">Each cell holds a category rather than a smoothly varying number.</p>
</div>

<div class="quiz" data-answer="2" markdown>
<p class="quiz-q">What links a vector feature to its descriptive information?</p>

- Its symbology
- Its record in the attribute table
- Its map projection

<p class="quiz-why">Every feature has a row of attributes in the table.</p>
</div>

<div class="quiz" data-answer="3" markdown>
<p class="quiz-q">Making raster cells smaller (finer resolution) generally…</p>

- Shows less detail and smaller files
- Has no effect on file size
- Shows more detail but makes larger files

<p class="quiz-why">More, smaller cells capture more detail and take more storage.</p>
</div>

<div class="quiz" data-answer="2" markdown>
<p class="quiz-q">Which is best represented as a polygon?</p>

- A hiking trail
- A lake
- A fire hydrant

<p class="quiz-why">A lake has an area with a boundary; hydrants are points and trails are lines.</p>
</div>

</div>

</section>

</div>
