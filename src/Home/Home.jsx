import {
  Badge,
  Button,
  CardContent,
  CardMedia,
  Checkbox,
  Chip,
  FormControlLabel,
  MenuItem,
  Radio,
  RadioGroup,
  Select,
  Tab,
  Tabs,
  TextField,
  Autocomplete,
  Typography,
} from "@mui/material";
import React from "react";
import { Sofa, HandCoins, SearchIcon, Tent, Search } from "lucide-react";
import "./Home.styles.scss";
import { useState } from "react";
import Offer from "../Offer/Offer";
import { useNavigate } from "react-router-dom";
function Home() {
 
 const cityLocations = {
  Hyderabad: [
    "Madhapur, 100 Feet Road, Ayyappa Society",
    "Madhapur, Image Gardens Road, Kavuri Hills",
    "Madhapur, Road No. 36, Jubilee Hills",
    "Madhapur, Patrika Nagar, Hitech City",
    "Gachibowli, Gachibowli-Miyapur Road, Anjaiah Nagar",
    "Gachibowli, Telecom Nagar, Street No. 1",
    "Gachibowli, Indira Nagar, GPRA Campus Road",
    "Gachibowli, Chhota Anjaiah Nagar",
    "Kondapur, Botanical Garden Road, Raghavendra Colony",
    "Kondapur, Road No. 3, Jayabheri Enclave",
    "Kondapur, Whitefields, Masjid Banda",
    "Kondapur, Kothaguda Cross Road",
    "Kukatpally, KPHB Colony, 5th Phase",
    "Kukatpally, KPHB Colony, 9th Phase",
    "Miyapur, Miyapur Main Road",
    "Manikonda, Lanco Hills Road",
    "Banjara Hills, Road No. 12",
    "Jubilee Hills, Road No. 45",
    "Ameerpet, SR Nagar Colony",
    "Begumpet, Prakash Nagar",
    "Nallagandla, HUDA Residential Layout",
    "Narsingi, Main Road",
    "Hafeezpet, Hafeezpet Main Road",
    "Kothaguda, Prasanthi Nagar Colony"
  ],

  Mumbai: [],
  Bangalore: [],
  Chennai: [],
  Delhi: []
};




  const [house, setHouse] = useState("Full House");
  const [newBuilder, setNewBuilder] = useState(false);
  const [tab, setTab] = useState(0);
  const [location, setLocation] = useState("");
  const [city, setCity] = useState("Hyderabad");
  const [search, setSearch] = useState("");
  const [property, setProperty] = useState("full House");
  const [buyBhk, setBuyBhk] = useState([]);
  const [rentBhk, setRentBhk] = useState([]);
  const [tenant, setTenant] = useState("");
  const [mate, setMate] = useState("");
  const [construction, setConstruction] = useState("");
  const [rent, setRent] = useState([]);
  const [availability, setAvailability] = useState("");
  const [commercial, setCommercial] = useState("Rent");
  const navigate = useNavigate()
  const handleSearch = () => {
    const searchData = {
       city,
    location,
    property,
    buyBhk,
    rentBhk,
    construction,
    tenant,
    mate,
    commercial,
    rent,
    availability,
    }
   navigate("/property", { state: searchData });
  }
  return (
    <div>
    <div className="home-page">
      <Typography className="title-home" variant="h4">
        World's Largest NoBrokerage Property Site
      </Typography>
      <div className="property-logo">
        <Button>
          <Sofa size={20} /> Home Interiors
        </Button>

        <Button>
          
          <HandCoins size={20} />
          45 Days Guarantee
        </Button>
      </div>
      <div className="tab-main">
        <Tabs
          value={tab}
          onChange={(e, newValue) => setTab(newValue)}
          centered
          className="all-tab"
        >
          <Tab label="buy" />
          <Tab label="Rent" />
          <Tab label="Commercial" />
        </Tabs>
        <div className="search-box">
          <Select value={city} onChange={(e) => setCity(e.target.value)}>
            <MenuItem value="Hyderabad">Hyderabad</MenuItem>
            <MenuItem value="Mumbai">Mumbai</MenuItem>
            <MenuItem value="Bangalore">Bangalore</MenuItem>
            <MenuItem value="Chennai">Chennai</MenuItem>
            <MenuItem value="Delhi">Delhi</MenuItem>
            <MenuItem value="Pune">Pune</MenuItem>
            <MenuItem value="Kolkata">Kolkata</MenuItem>
            <MenuItem value="Ahmedabad">Ahmedabad</MenuItem>
            <MenuItem value="Jaipur">Jaipur</MenuItem>
          </Select>

         <Autocomplete
        multiple
        limitTags={3}
        className="auto-text"
        options={cityLocations[city] || []}
        value={location ? location.split(",") : []}
        onChange={(event,newValue) => setLocation(newValue.join(", "))}
        renderInput={(params) => (
          <TextField 
          {...params}
          fullWidth
          className="search-main"
          label='Search upto 3 localities, societies or landmarks'
          />
        )}
         />
         <Button
         className="search-btn"
         variant="contained"
         onClick={handleSearch}
         color="error"
         startIcon={<Search size={14} />}
         >
            Search
         </Button>
        </div>
        <div className="buy-radio">
          {tab === 0 && (
            <RadioGroup
              value={property}
              className="radio-buy"
              onChange={(e) => setProperty(e.target.value)}
            >
              <FormControlLabel
                control={<Radio />}
                label="full House"
                value="full House"
              />
              <FormControlLabel
                control={<Radio />}
                label="Land/Plot"
                value="land/Plot"
              />
            </RadioGroup>
          )}
          {tab === 0 && property === "full House" && (
            <div className="radio-box">
              <Select
                sx={{ width: 180, height: 30 }}
                value={buyBhk}
                multiple
                displayEmpty
                className="bhk-text"
                onChange={(e) => setBuyBhk(e.target.value)}
                renderValue={(selected) =>
                  selected.length === 0 ? "Selected BHK" : selected.join(", ")
                }
              >
                <MenuItem value="1 BHK">
                  <Checkbox checked={buyBhk.includes("1 BHK")}></Checkbox>1 BHK
                </MenuItem>
                <MenuItem value="2 BHK">
                  <Checkbox checked={buyBhk.includes("2 BHK")}></Checkbox>2 BHK
                </MenuItem>
                <MenuItem value="3 BHK">
                  <Checkbox checked={buyBhk.includes("3 BHK")}></Checkbox>3 BHK
                </MenuItem>
                <MenuItem value="4 BHK">
                  <Checkbox checked={buyBhk.includes("4 BHK")}></Checkbox>4 BHK
                </MenuItem>
              </Select>

              <Select
                value={construction}
                displayEmpty
                className="bhk-text"
                sx={{ width: 150, height: 30, fontSize: "12px" }}
                onChange={(e) => setConstruction(e.target.value)}
              >
                <MenuItem value="" disabled>
                  select
                </MenuItem>
                <MenuItem value="Under Contuctuon">Under Contuctuon</MenuItem>
                <MenuItem value="Ready">Ready</MenuItem>
              </Select>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={newBuilder}
                    onChange={(e) => setNewBuilder(e.target.checked)}
                  />
                }
                label="New Building Project"
              />
            </div>
          )}
        </div>
      </div>
      <div className="rent">
        {tab === 1 && (
          <div>
            <RadioGroup
              className="rent-radio"
              value={property}
              onChange={(e) => setProperty(e.target.value)}
            >
              <FormControlLabel
                value="full House"
                control={<Radio />}
                label="Full House"
              />
              <FormControlLabel
                value="PG/Hostal"
                control={<Radio />}
                label="PG/Hostal"
              />
              <FormControlLabel
                value="Flat Mate"
                control={<Radio />}
                label="Flate Mate"
              />
            </RadioGroup>
          </div>
        )}
        {tab === 1 && property === "full House" && (
          <div className="rent-radios">
            <Select
              displayEmpty
              multiple
              value={rentBhk}
              onChange={(e) => setRentBhk(e.target.value)}
              renderValue={(selected) =>
                selected.length === 0 ? "Selected BHK" : selected.join(", ")
              }
            >
              <MenuItem value="1 BHK">
                <Checkbox checked={rentBhk.includes("1 BHK")} />1 BHK
              </MenuItem>

              <MenuItem value="2 BHK">
                <Checkbox checked={rentBhk.includes("2 BHK")} />2 BHK
              </MenuItem>

              <MenuItem value="3 BHK">
                <Checkbox checked={rentBhk.includes("3 BHK")} />3 BHK
              </MenuItem>

              <MenuItem value="4 BHK">
                <Checkbox checked={rentBhk.includes("4 BHK")} />4 BHK
              </MenuItem>

              <MenuItem value="5 BHK">
                <Checkbox checked={rentBhk.includes("5 BHK")} />5 BHK
              </MenuItem>
            </Select>
          </div>
        )}
        {tab === 1 && property === "PG/Hostal" && (
          <div className="rent-radios">
            <Select
              displayEmpty
              value={tenant}
              onChange={(e) => setTenant(e.target.value)}
            >
              <MenuItem value="" disabled>
                Select Gender
              </MenuItem>
              <MenuItem value="Male">Male</MenuItem>
              <MenuItem value="female">Female</MenuItem>
              <MenuItem value="AnyOne">Anyone</MenuItem>
            </Select>

            <Select
              displayEmpty
              value={mate}
              onChange={(e) => setMate(e.target.value)}
            >
              <MenuItem value="" disabled>
                Select Room
              </MenuItem>
              <MenuItem value="Single Room">Single Room</MenuItem>
              <MenuItem value="Double Sharing">Double Sharing</MenuItem>
              <MenuItem value="Triple Sharing">Triple Sharing</MenuItem>
              <MenuItem value="Four Sharing">Four Sharing</MenuItem>
            </Select>
          </div>
        )}

        {tab === 1 && property === "Flat Mate" && (
          <div className="rent-radios">
            <Select
              displayEmpty
              value={tenant}
              onChange={(e) => setTenant(e.target.value)}
            >
              <MenuItem value="" disabled>
                Tenant Type
              </MenuItem>
              <MenuItem value="Male">Male</MenuItem>
              <MenuItem value="female">Female</MenuItem>
              <MenuItem value="AnyOne">Anyone</MenuItem>
            </Select>

            <Select
              displayEmpty
              value={mate}
              onChange={(e) => setMate(e.target.value)}
            >
              <MenuItem value="" disabled>
                Room Type
              </MenuItem>
              <MenuItem value="Single Room">Single Room</MenuItem>
              <MenuItem value="Double Sharing">Double Sharing</MenuItem>
              <MenuItem value="Triple Sharing">Triple Sharing</MenuItem>
              <MenuItem value="Four Sharing">Four Sharing</MenuItem>
            </Select>
          </div>
        )}
      </div>
      {tab === 2 && (
        <div className="commercial-radio">
          <RadioGroup
            className="rent-radio"
            value={commercial}
            onChange={(e) => setCommercial(e.target.value)}
          >
            <FormControlLabel value="Rent" control={<Radio />} label="Rent" />
            <FormControlLabel value="Buy" control={<Radio />} label="Buy" />
          </RadioGroup>
          {tab === 2 && commercial === "Rent" && (
            <div>
              <Select
                className="radio-comm"
                value={rent}
                displayEmpty
                multiple
                onChange={(e) => setRent(e.target.value)}
                renderValue={(selected) =>
                  selected.length === 0
                    ? "Selected Property"
                    : selected.join(", ")
                }
              >
                <MenuItem value="Office Space">
                  <Checkbox checked={rent.includes("Office Space")}></Checkbox>
                  Office Space
                </MenuItem>
                <MenuItem value="Co-Working">
                  <Checkbox checked={rent.includes("Co-Working")}></Checkbox>
                  Co-Working
                </MenuItem>
                <MenuItem value="Shop">
                  <Checkbox checked={rent.includes("Shop")}></Checkbox>Shop
                </MenuItem>
                <MenuItem value="Showroom">
                  <Checkbox checked={rent.includes("Showroom")}></Checkbox>
                  Showroom
                </MenuItem>
                <MenuItem value="Industrial Building">
                  <Checkbox
                    checked={rent.includes("Industrial Building")}
                  ></Checkbox>
                  Industrial Building
                </MenuItem>
                <MenuItem value="Industrial Shed">
                  <Checkbox
                    checked={rent.includes("Industrial Shed")}
                  ></Checkbox>
                  Industrial Shed
                </MenuItem>
                <MenuItem value="Gowdown/WareHouse">
                  <Checkbox
                    checked={rent.includes("Gowdown/WareHouse")}
                  ></Checkbox>
                  Gowdown/WareHouse
                </MenuItem>
                <MenuItem value="Other Business">
                  <Checkbox
                    checked={rent.includes("Other Business")}
                  ></Checkbox>
                  Other Business
                </MenuItem>
                <MenuItem value="Restarant/Cafe">
                  <Checkbox
                    checked={rent.includes("Restarant/Cafe")}
                  ></Checkbox>
                  Restarant/Cafe
                </MenuItem>
              </Select>
            </div>
          )}
          <div>
            {tab === 2 && commercial === "Buy" && (
              <Select
                className="radio-comm"
                value={rent}
                displayEmpty
                multiple
                onChange={(e) => setRent(e.target.value)}
                renderValue={(selected) =>
                  selected.length === 0
                    ? "Selected Property"
                    : selected.join(", ")
                }
              >
                <MenuItem value="Office Space">
                  <Checkbox checked={rent.includes("Office Space")}></Checkbox>
                  Office Space
                </MenuItem>
                <MenuItem value="Co-Working">
                  <Checkbox checked={rent.includes("Co-Working")}></Checkbox>
                  Co-Working
                </MenuItem>
                <MenuItem value="Shop">
                  <Checkbox checked={rent.includes("Shop")}></Checkbox>Shop
                </MenuItem>
                <MenuItem value="Showroom">
                  <Checkbox checked={rent.includes("Showroom")}></Checkbox>
                  Showroom
                </MenuItem>
                <MenuItem value="Industrial Building">
                  <Checkbox
                    checked={rent.includes("Industrial Building")}
                  ></Checkbox>
                  Industrial Building
                </MenuItem>
                <MenuItem value="Industrial Shed">
                  <Checkbox
                    checked={rent.includes("Industrial Shed")}
                  ></Checkbox>
                  Industrial Shed
                </MenuItem>
                <MenuItem value="Gowdown/WareHouse">
                  <Checkbox
                    checked={rent.includes("Gowdown/WareHouse")}
                  ></Checkbox>
                  Gowdown/WareHouse
                </MenuItem>
                <MenuItem value="Other Business">
                  <Checkbox
                    checked={rent.includes("Other Business")}
                  ></Checkbox>
                  Other Business
                </MenuItem>
                <MenuItem value="Restarant/Cafe">
                  <Checkbox
                    checked={rent.includes("Restarant/Cafe")}
                  ></Checkbox>
                  Restarant/Cafe
                </MenuItem>
              </Select>
            )}
            <Select
              className="radio-comm"
              displayEmpty
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
            >
              <MenuItem value="" disabled>
                Availability
              </MenuItem>
              <MenuItem value="Immediate">Immediate</MenuItem>
              <MenuItem value="Within 15 Days">Within 15 Days</MenuItem>
              <MenuItem value="Within 30 Days">Within 30 Days</MenuItem>
              <MenuItem value="After 30 Days">After 30 Days</MenuItem>
            </Select>
          </div>
        </div>
      )}

      <Typography className="endline">
           Are you a Property Owner?
      </Typography>
      <Button className="property-btn" variant="contained" color="success">
Post Free Property Ad
      </Button>

      <Typography className="middle-ad">
        <HandCoins /> 
Do you know how much loan you can get? Get maximum with NoBroker
       <Button className="check-btn" variant="outlined">Check Eligibility</Button>
      </Typography>

    </div>
      
    <Offer />
</div>
  );
}

export default Home;
