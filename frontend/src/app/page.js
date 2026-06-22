"use client";

import { useEffect, useRef, useState } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import Fuse from "fuse.js";

const places = [
  { id: "1", name: "Afghanistan", type: "Country", aliases: [] },
  { id: "2", name: "Albania", type: "Country", aliases: [] },
  { id: "3", name: "Algeria", type: "Country", aliases: [] },
  { id: "4", name: "Andorra", type: "Country", aliases: [] },
  { id: "5", name: "Angola", type: "Country", aliases: [] },
  { id: "6", name: "Antigua and Barbuda", type: "Country", aliases: [] },
  { id: "7", name: "Argentina", type: "Country", aliases: [] },
  { id: "8", name: "Armenia", type: "Country", aliases: [] },
  { id: "9", name: "Australia", type: "Country", aliases: [] },
  { id: "10", name: "Austria", type: "Country", aliases: [] },
  { id: "11", name: "Azerbaijan", type: "Country", aliases: [] },
  { id: "12", name: "Bahamas", type: "Country", aliases: ["The Bahamas"] },
  { id: "13", name: "Bahrain", type: "Country", aliases: [] },
  { id: "14", name: "Bangladesh", type: "Country", aliases: [] },
  { id: "15", name: "Barbados", type: "Country", aliases: [] },
  { id: "16", name: "Belarus", type: "Country", aliases: [] },
  { id: "17", name: "Belgium", type: "Country", aliases: [] },
  { id: "18", name: "Belize", type: "Country", aliases: [] },
  { id: "19", name: "Benin", type: "Country", aliases: [] },
  { id: "20", name: "Bhutan", type: "Country", aliases: [] },
  {
    id: "21",
    name: "Bolivia",
    type: "Country",
    aliases: ["Plurinational State of Bolivia"],
  },
  {
    id: "22",
    name: "Bosnia and Herzegovina",
    type: "Country",
    aliases: ["Bosnia"],
  },
  { id: "23", name: "Botswana", type: "Country", aliases: [] },
  { id: "24", name: "Brazil", type: "Country", aliases: [] },
  { id: "25", name: "Brunei", type: "Country", aliases: ["Brunei Darussalam"] },
  { id: "26", name: "Bulgaria", type: "Country", aliases: [] },
  { id: "27", name: "Burkina Faso", type: "Country", aliases: [] },
  { id: "28", name: "Burundi", type: "Country", aliases: [] },
  { id: "29", name: "Cabo Verde", type: "Country", aliases: ["Cape Verde"] },
  { id: "30", name: "Cambodia", type: "Country", aliases: [] },
  { id: "31", name: "Cameroon", type: "Country", aliases: [] },
  { id: "32", name: "Canada", type: "Country", aliases: [] },
  { id: "33", name: "Central African Republic", type: "Country", aliases: [] },
  { id: "34", name: "Chad", type: "Country", aliases: [] },
  { id: "35", name: "Chile", type: "Country", aliases: [] },
  {
    id: "36",
    name: "China",
    type: "Country",
    aliases: ["People's Republic of China", "PRC"],
  },
  { id: "37", name: "Colombia", type: "Country", aliases: [] },
  { id: "38", name: "Comoros", type: "Country", aliases: [] },
  {
    id: "39",
    name: "Congo",
    type: "Country",
    aliases: ["Republic of the Congo"],
  },
  { id: "40", name: "Costa Rica", type: "Country", aliases: [] },
  {
    id: "41",
    name: "Côte d'Ivoire",
    type: "Country",
    aliases: ["Ivory Coast"],
  },
  { id: "42", name: "Croatia", type: "Country", aliases: [] },
  { id: "43", name: "Cuba", type: "Country", aliases: [] },
  { id: "44", name: "Cyprus", type: "Country", aliases: [] },
  { id: "45", name: "Czechia", type: "Country", aliases: ["Czech Republic"] },
  {
    id: "46",
    name: "Democratic People's Republic of Korea",
    type: "Country",
    aliases: ["North Korea", "DPRK"],
  },
  {
    id: "47",
    name: "Democratic Republic of the Congo",
    type: "Country",
    aliases: ["DR Congo", "DRC", "Congo-Kinshasa"],
  },
  { id: "48", name: "Denmark", type: "Country", aliases: [] },
  { id: "49", name: "Djibouti", type: "Country", aliases: [] },
  { id: "50", name: "Dominica", type: "Country", aliases: [] },
  { id: "51", name: "Dominican Republic", type: "Country", aliases: [] },
  { id: "52", name: "Ecuador", type: "Country", aliases: [] },
  { id: "53", name: "Egypt", type: "Country", aliases: [] },
  { id: "54", name: "El Salvador", type: "Country", aliases: [] },
  { id: "55", name: "Equatorial Guinea", type: "Country", aliases: [] },
  { id: "56", name: "Eritrea", type: "Country", aliases: [] },
  { id: "57", name: "Estonia", type: "Country", aliases: [] },
  { id: "58", name: "Eswatini", type: "Country", aliases: ["Swaziland"] },
  { id: "59", name: "Ethiopia", type: "Country", aliases: [] },
  { id: "60", name: "Fiji", type: "Country", aliases: [] },
  { id: "61", name: "Finland", type: "Country", aliases: [] },
  { id: "62", name: "France", type: "Country", aliases: [] },
  { id: "63", name: "Gabon", type: "Country", aliases: [] },
  { id: "64", name: "Gambia", type: "Country", aliases: ["The Gambia"] },
  { id: "65", name: "Georgia", type: "Country", aliases: [] },
  { id: "66", name: "Germany", type: "Country", aliases: [] },
  { id: "67", name: "Ghana", type: "Country", aliases: [] },
  { id: "68", name: "Greece", type: "Country", aliases: [] },
  { id: "69", name: "Grenada", type: "Country", aliases: [] },
  { id: "70", name: "Guatemala", type: "Country", aliases: [] },
  { id: "71", name: "Guinea", type: "Country", aliases: [] },
  { id: "72", name: "Guinea-Bissau", type: "Country", aliases: [] },
  { id: "73", name: "Guyana", type: "Country", aliases: [] },
  { id: "74", name: "Haiti", type: "Country", aliases: [] },
  { id: "75", name: "Honduras", type: "Country", aliases: [] },
  { id: "76", name: "Hungary", type: "Country", aliases: [] },
  { id: "77", name: "Iceland", type: "Country", aliases: [] },
  { id: "78", name: "India", type: "Country", aliases: [] },
  { id: "79", name: "Indonesia", type: "Country", aliases: [] },
  {
    id: "80",
    name: "Iran",
    type: "Country",
    aliases: ["Islamic Republic of Iran"],
  },
  { id: "81", name: "Iraq", type: "Country", aliases: [] },
  { id: "82", name: "Ireland", type: "Country", aliases: [] },
  { id: "83", name: "Israel", type: "Country", aliases: [] },
  { id: "84", name: "Italy", type: "Country", aliases: [] },
  { id: "85", name: "Jamaica", type: "Country", aliases: [] },
  { id: "86", name: "Japan", type: "Country", aliases: [] },
  { id: "87", name: "Jordan", type: "Country", aliases: [] },
  { id: "88", name: "Kazakhstan", type: "Country", aliases: [] },
  { id: "89", name: "Kenya", type: "Country", aliases: [] },
  { id: "90", name: "Kiribati", type: "Country", aliases: [] },
  { id: "91", name: "Kuwait", type: "Country", aliases: [] },
  { id: "92", name: "Kyrgyzstan", type: "Country", aliases: [] },
  {
    id: "93",
    name: "Lao People's Democratic Republic",
    type: "Country",
    aliases: ["Laos"],
  },
  { id: "94", name: "Latvia", type: "Country", aliases: [] },
  { id: "95", name: "Lebanon", type: "Country", aliases: [] },
  { id: "96", name: "Lesotho", type: "Country", aliases: [] },
  { id: "97", name: "Liberia", type: "Country", aliases: [] },
  { id: "98", name: "Libya", type: "Country", aliases: [] },
  { id: "99", name: "Liechtenstein", type: "Country", aliases: [] },
  { id: "100", name: "Lithuania", type: "Country", aliases: [] },
  { id: "101", name: "Luxembourg", type: "Country", aliases: [] },
  { id: "102", name: "Madagascar", type: "Country", aliases: [] },
  { id: "103", name: "Malawi", type: "Country", aliases: [] },
  { id: "104", name: "Malaysia", type: "Country", aliases: [] },
  { id: "105", name: "Maldives", type: "Country", aliases: [] },
  { id: "106", name: "Mali", type: "Country", aliases: [] },
  { id: "107", name: "Malta", type: "Country", aliases: [] },
  { id: "108", name: "Marshall Islands", type: "Country", aliases: [] },
  { id: "109", name: "Mauritania", type: "Country", aliases: [] },
  { id: "110", name: "Mauritius", type: "Country", aliases: [] },
  { id: "111", name: "Mexico", type: "Country", aliases: [] },
  {
    id: "112",
    name: "Micronesia",
    type: "Country",
    aliases: ["Federated States of Micronesia"],
  },
  { id: "113", name: "Monaco", type: "Country", aliases: [] },
  { id: "114", name: "Mongolia", type: "Country", aliases: [] },
  { id: "115", name: "Montenegro", type: "Country", aliases: [] },
  { id: "116", name: "Morocco", type: "Country", aliases: [] },
  { id: "117", name: "Mozambique", type: "Country", aliases: [] },
  { id: "118", name: "Myanmar", type: "Country", aliases: ["Burma"] },
  { id: "119", name: "Namibia", type: "Country", aliases: [] },
  { id: "120", name: "Nauru", type: "Country", aliases: [] },
  { id: "121", name: "Nepal", type: "Country", aliases: [] },
  { id: "122", name: "Netherlands", type: "Country", aliases: ["Holland"] },
  { id: "123", name: "New Zealand", type: "Country", aliases: [] },
  { id: "124", name: "Nicaragua", type: "Country", aliases: [] },
  { id: "125", name: "Niger", type: "Country", aliases: [] },
  { id: "126", name: "Nigeria", type: "Country", aliases: [] },
  {
    id: "127",
    name: "North Macedonia",
    type: "Country",
    aliases: ["Macedonia"],
  },
  { id: "128", name: "Norway", type: "Country", aliases: [] },
  { id: "129", name: "Oman", type: "Country", aliases: [] },
  { id: "130", name: "Pakistan", type: "Country", aliases: [] },
  { id: "131", name: "Palau", type: "Country", aliases: [] },
  { id: "132", name: "Panama", type: "Country", aliases: [] },
  { id: "133", name: "Papua New Guinea", type: "Country", aliases: [] },
  { id: "134", name: "Paraguay", type: "Country", aliases: [] },
  { id: "135", name: "Peru", type: "Country", aliases: [] },
  {
    id: "136",
    name: "Philippines",
    type: "Country",
    aliases: ["The Philippines"],
  },
  { id: "137", name: "Poland", type: "Country", aliases: [] },
  { id: "138", name: "Portugal", type: "Country", aliases: [] },
  { id: "139", name: "Qatar", type: "Country", aliases: [] },
  {
    id: "140",
    name: "Republic of Korea",
    type: "Country",
    aliases: ["South Korea", "Korea"],
  },
  {
    id: "141",
    name: "Republic of Moldova",
    type: "Country",
    aliases: ["Moldova"],
  },
  { id: "142", name: "Romania", type: "Country", aliases: [] },
  {
    id: "143",
    name: "Russian Federation",
    type: "Country",
    aliases: ["Russia"],
  },
  { id: "144", name: "Rwanda", type: "Country", aliases: [] },
  {
    id: "145",
    name: "Saint Kitts and Nevis",
    type: "Country",
    aliases: ["St Kitts and Nevis"],
  },
  { id: "146", name: "Saint Lucia", type: "Country", aliases: ["St Lucia"] },
  {
    id: "147",
    name: "Saint Vincent and the Grenadines",
    type: "Country",
    aliases: ["St Vincent and the Grenadines"],
  },
  { id: "148", name: "Samoa", type: "Country", aliases: [] },
  { id: "149", name: "San Marino", type: "Country", aliases: [] },
  {
    id: "150",
    name: "Sao Tome and Principe",
    type: "Country",
    aliases: ["São Tomé and Príncipe"],
  },
  { id: "151", name: "Saudi Arabia", type: "Country", aliases: [] },
  { id: "152", name: "Senegal", type: "Country", aliases: [] },
  { id: "153", name: "Serbia", type: "Country", aliases: [] },
  { id: "154", name: "Seychelles", type: "Country", aliases: [] },
  { id: "155", name: "Sierra Leone", type: "Country", aliases: [] },
  { id: "156", name: "Singapore", type: "Country", aliases: [] },
  { id: "157", name: "Slovakia", type: "Country", aliases: [] },
  { id: "158", name: "Slovenia", type: "Country", aliases: [] },
  { id: "159", name: "Solomon Islands", type: "Country", aliases: [] },
  { id: "160", name: "Somalia", type: "Country", aliases: [] },
  { id: "161", name: "South Africa", type: "Country", aliases: [] },
  { id: "162", name: "South Sudan", type: "Country", aliases: [] },
  { id: "163", name: "Spain", type: "Country", aliases: [] },
  { id: "164", name: "Sri Lanka", type: "Country", aliases: [] },
  { id: "165", name: "Sudan", type: "Country", aliases: [] },
  { id: "166", name: "Suriname", type: "Country", aliases: [] },
  { id: "167", name: "Sweden", type: "Country", aliases: [] },
  { id: "168", name: "Switzerland", type: "Country", aliases: [] },
  {
    id: "169",
    name: "Syrian Arab Republic",
    type: "Country",
    aliases: ["Syria"],
  },
  { id: "170", name: "Tajikistan", type: "Country", aliases: [] },
  { id: "171", name: "Thailand", type: "Country", aliases: [] },
  { id: "172", name: "Timor-Leste", type: "Country", aliases: ["East Timor"] },
  { id: "173", name: "Togo", type: "Country", aliases: [] },
  { id: "174", name: "Tonga", type: "Country", aliases: [] },
  { id: "175", name: "Trinidad and Tobago", type: "Country", aliases: [] },
  { id: "176", name: "Tunisia", type: "Country", aliases: [] },
  { id: "177", name: "Türkiye", type: "Country", aliases: ["Turkey"] },
  { id: "178", name: "Turkmenistan", type: "Country", aliases: [] },
  { id: "179", name: "Tuvalu", type: "Country", aliases: [] },
  { id: "180", name: "Uganda", type: "Country", aliases: [] },
  { id: "181", name: "Ukraine", type: "Country", aliases: [] },
  {
    id: "182",
    name: "United Arab Emirates",
    type: "Country",
    aliases: ["UAE"],
  },
  {
    id: "183",
    name: "United Kingdom",
    type: "Country",
    aliases: ["UK", "Britain", "Great Britain"],
  },
  {
    id: "184",
    name: "United Republic of Tanzania",
    type: "Country",
    aliases: ["Tanzania"],
  },
  {
    id: "185",
    name: "United States",
    type: "Country",
    aliases: ["USA", "US", "America", "United States of America"],
  },
  { id: "186", name: "Uruguay", type: "Country", aliases: [] },
  { id: "187", name: "Uzbekistan", type: "Country", aliases: [] },
  { id: "188", name: "Vanuatu", type: "Country", aliases: [] },
  {
    id: "189",
    name: "Venezuela",
    type: "Country",
    aliases: ["Bolivarian Republic of Venezuela"],
  },
  { id: "190", name: "Viet Nam", type: "Country", aliases: ["Vietnam"] },
  { id: "191", name: "Yemen", type: "Country", aliases: [] },
  { id: "192", name: "Zambia", type: "Country", aliases: [] },
  { id: "193", name: "Zimbabwe", type: "Country", aliases: [] },
  {
    id: "194",
    name: "Holy See",
    type: "Observer State",
    aliases: ["Vatican City"],
  },
  {
    id: "195",
    name: "State of Palestine",
    type: "Observer State",
    aliases: ["Palestine"],
  },
];

const fuse = new Fuse(places, {
  keys: ["name", "country", "type", "aliases"],
  threshold: 0.35,
  includeScore: true,
});

const searchPlaces = (query, setResults) => {
  console.log(query);
  const results =
    query.trim() === ""
      ? []
      : fuse
          .search(query)
          .slice(0, 10)
          .map((result) => result.item);

  console.log(results);

  setResults(results);
};

export default function Home() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const mapContainer = useRef(null);

  useEffect(() => {
    if (!mapContainer.current) return;

    const map = new maplibregl.Map({
      container: mapContainer.current,
      style: "https://tiles.openfreemap.org/styles/liberty",
      center: [0, 20],
      zoom: 1.5,
    });

    return () => {
      map.remove();
    };
  }, []);

  return (
    <main>
      <div style={{ position: "relative", width: "100vw", height: "100vh" }}>
        <div
          ref={mapContainer}
          style={{
            width: "100%",
            height: "100%",
          }}
        />

        <form
          onSubmit={(e) => e.preventDefault()}
          style={{
            position: "absolute",
            top: "20px",
            left: "20px",
            zIndex: 10,
            background: "white",
          }}
        >
          <input
            type="text"
            value={query}
            placeholder="Search country/region..."
            onChange={(e) => {
              const value = e.target.value;
              setQuery(value);
              searchPlaces(value, setResults);
            }}
          />
        </form>
        <ul
          style={{
            position: "absolute",
            top: "45px",
            left: "20px",
            zIndex: 10,
            background: "white",
          }}
        >
          {results.map((result) => (
            <li key={result.id}>
              <button
                onClick={() =>
                  console.log("The country you selected is", result.name)
                }
              >
                {result.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
