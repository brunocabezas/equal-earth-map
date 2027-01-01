<p align="center"><img src="favicon.svg" width="72" alt=""></p>

<h1 align="center">Equal Earth Map</h1>

<p align="center">
  An interactive world atlas in the Equal Earth projection.<br>
  Countries keep their true relative sizes, unlike Mercator.
</p>

<p align="center">
  <a href="https://equalearthatlas.com"><b>Open the map</b></a>
  &nbsp; <a href="#en-español">En español</a>
  &nbsp; <a href="TECH_README.md">Technical README</a>
</p>

<img src="docs/readme/opening.webp" width="100%" alt="The Equal Earth atlas on a wide screen, with Africa near the center and coral Mercator stripes over the countries.">

## Why this exists

A Mercator web map stretches land near the poles. Greenland can look as large as Africa, even though Africa is about 14 times larger. Equal Earth is an equal-area projection: land that is twice as large on Earth takes about twice the space on the map.

This atlas is for anyone who wants to see that difference, then look up a country or city. It is not an official map, and it does not set borders. Country and city names stay in English until translated place data exists.

## Look closer

### True size, with Mercator as a comparison

Filled countries are true size. Coral stripes show how large the same land looks on Mercator. You can hide the stripes, blend the two maps, or put them side by side.

<img src="docs/readme/opening.webp" width="100%" alt="Coral stripes around high-latitude countries, showing how much larger Mercator draws them.">

### A page and figures for each country

Select a country to see its true area and how Mercator changes that size. Each country also has its own page, such as [France](https://equalearthatlas.com/country/france/).

<img src="docs/readme/country.webp" width="100%" alt="France selected on the atlas, with its true area, the Mercator comparison, and buttons to copy the link or the country JSON.">

### The country figures are downloadable

On a wide screen, the header Download button saves every country’s true area and Mercator ratio as CSV or JSON. On a phone, the same files are in About. Names in the files are English, matching the map.

<img src="docs/readme/download.webp" width="100%" alt="The Download menu open in the top bar, with CSV and JSON files for all countries.">

### Made for a phone

The atlas opens from a shared link, pans and zooms, and keeps search, layers, About, and the place card on a narrow screen. Country downloads sit in About.

<img src="docs/readme/phone.webp" width="100%" alt="The atlas on a phone, with the compact top bar, Mercator switch, and zoom controls.">

## Also good to know

|                                     |                                                                                                        |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------ |
| **Seven languages.**                | English, Spanish, French, Portuguese, Arabic, Chinese, and Russian. Each language has its own address. |
| **Public-domain vectors.**          | The globe uses [Natural Earth](https://www.naturalearthdata.com/) 1:50 million data.                   |
| **Wall maps.**                      | The Patterson political map and the BMZ physical map are available as downloads.                       |
| **No ads, no cookies, no account.** | Visit counts use GoatCounter without cookies.                                                          |

The Equal Earth projection is by Bojan Šavrič, Tom Patterson, and Bernhard Jenny. The political wall map is by Tom Patterson. The physical wall map is the BMZ German edition.

Want to run it or change something? Start with the [technical README](TECH_README.md).

## En español

**Equal Earth Map** es un atlas mundial interactivo en la proyección Equal Earth. Los países conservan su tamaño relativo real, a diferencia de Mercator. Puedes buscar un país, comparar el tamaño en Mercator y descargar las áreas en CSV o JSON.

[Abrir el mapa en español](https://equalearthatlas.com/es/)
