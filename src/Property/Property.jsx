import React, { useState } from "react";
import "./Property.styles.scss";
import { useLocation } from "react-router-dom";

import {
  Radio,
  Autocomplete,
  Button,
  Checkbox,
  FormControlLabel,
  FormGroup,
  RadioGroup,
  Slider,
  Tab,
  Tabs,
  TextField,
  Typography,
  ButtonGroup,
  
} from "@mui/material";

import { Search, RotateCcw, MapPin, IndianRupee } from "lucide-react";
import House from "../House/House";

function Property() {
  const { state } = useLocation();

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
      "Kothaguda, Prasanthi Nagar Colony",
    ],

    Mumbai: [],
    Bangalore: [],
    Chennai: [],
    Delhi: [],
  };

  // Main states
  const [tab, setTab] = useState(0);
  const [city, setCity] = useState(state?.city || "Hyderabad");
  const [location, setLocation] = useState(state?.location || "");

  // Filter states
  const [bhk, setBhk] = useState([]);
  const [builder, setBuilder] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 100000000]);

  const [status, setStatus] = useState("");
  const [furnishing, setFurnishing] = useState([]);
  const [propertyType, setPropertyType] = useState([]);
  const [parking, setParking] = useState([]);

  // Premium filter states
  const [square, setSquare] = useState([0, 100000]);
  const [propertyAge, setPropertyAge] = useState([]);
  const [showOnly, setShowOnly] = useState([]);
  const [bathroom, setBathroom] = useState("");
  const [removeSeen, setRemoveSeen] = useState(false);
  const [floors, setFloors] = useState([]);

  // Multiple checkbox handler
  const handleMultiple = (value, list, setter, checked) => {
    setter(checked ? [...list, value] : list.filter((item) => item !== value));
  };
  const [sortBy, setSortBy] = useState("default");

  const formatPrice = (value) => {
    if (value === 0) return "0";

    if (value >= 10000000) {
      return `${value / 10000000} Cr`;
    }

    return `${value / 100000} Lakhs`;
  };

  // Square feet formatter
  const formatSquare = (value) => {
    if (value === 0) return "0";

    return `${value.toLocaleString("en-IN")} sq.ft`;
  };

  // Reset all filters
  const handleReset = () => {
    setTab(0);
    setLocation("");

    setBhk([]);
    setBuilder(false);
    setPriceRange([0, 100000000]);

    setStatus("");
    setFurnishing([]);
    setPropertyType([]);
    setParking([]);

    setSquare([0, 100000]);
    setPropertyAge([]);
    setShowOnly([]);
    setBathroom("");
    setRemoveSeen(false);
    setFloors([]);
  };

  return (
    <div className="mainPage">
      <div className="top-search-bar">
        <Autocomplete
          multiple
          limitTags={1}
          options={cityLocations[city] || []}
          value={location ? location.split(", ") : []}
          onChange={(event, newValue) => setLocation(newValue.join(", "))}
          renderInput={(params) => (
            <TextField
              {...params}
              fullWidth
              className="search-property"
              label="Search upto 3 localities, societies or landmarks"
            />
          )}
        />

        <Button
          variant="contained"
          className="search-btn"
          color="error"
          startIcon={<Search size={14} />}
        >
          Search
        </Button>

        <Typography className="save-text" variant="body2">
          Save Search
        </Typography>
      </div>

      <div className="secound-page">
        {/* Search bar */}

        {/* Filters */}
        <div className="filter-main">
          <Tabs
            value={tab}
            className="filter-tab"
            onChange={(e, newValue) => setTab(newValue)}
          >
            <Tab label="Filters" />
            <Tab label="Premium Filters" />
          </Tabs>

          {/* NORMAL FILTERS */}
          {tab === 0 && (
            <div>
              <div>
                <Button
                  startIcon={<RotateCcw size={12} />}
                  onClick={handleReset}
                  color="inherit"
                  className="reset"
                >
                  Reset
                </Button>
              </div>

              {/* BHK */}
              <Typography className="bhk-type" variant="body2">
                BHK Type
              </Typography>

              <div className="btn-group">
                {["1 RK", "1 BHK", "2 BHK", "3 BHK", "4 BHK", "4+ BHK"].map(
                  (item) => (
                    <Button
                      key={item}
                      variant={bhk.includes(item) ? "contained" : "outlined"}
                      className="bhk-button"
                      onClick={() =>
                        handleMultiple(item, bhk, setBhk, !bhk.includes(item))
                      }
                    >
                      {item}
                    </Button>
                  ),
                )}
              </div>

              {/* BUILDER */}
              <FormGroup>
                <FormControlLabel
                  className="chk-box"
                  control={
                    <Checkbox
                      checked={builder}
                      onChange={(e) => setBuilder(e.target.checked)}
                    />
                  }
                  label="New Builder Projects"
                />
              </FormGroup>

              {/* PRICE */}
              <div className="price-label">
                Price Range :<span>{formatPrice(priceRange[0])}</span>
                to
                <span>{formatPrice(priceRange[1])}</span>
              </div>

              <Slider
                value={priceRange}
                onChange={(e, newValue) => setPriceRange(newValue)}
                min={0}
                max={100000000}
                step={200000}
                className="range"
                size="small"
                valueLabelDisplay="auto"
                valueLabelFormat={formatPrice}
                color="primary"
              />

              {/* PROPERTY STATUS */}
              <div>
                <Typography variant="body2">Property Status</Typography>

                <RadioGroup
                  className="radio-sidebar"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <FormControlLabel
                    value="Under Construction"
                    control={<Radio />}
                    label="Under Construction"
                  />

                  <FormControlLabel
                    value="Ready"
                    control={<Radio />}
                    label="Ready"
                  />
                </RadioGroup>
              </div>

              {/* FURNISHING */}
              <div>
                <Typography variant="body2">Furnishing</Typography>

                <FormGroup className="chk-boxs">
                  {["Full", "Semi", "None"].map((item) => (
                    <FormControlLabel
                      key={item}
                      className="chk-box"
                      label={item}
                      control={
                        <Checkbox
                          checked={furnishing.includes(item)}
                          onChange={(e) =>
                            handleMultiple(
                              item,
                              furnishing,
                              setFurnishing,
                              e.target.checked,
                            )
                          }
                        />
                      }
                    />
                  ))}
                </FormGroup>
              </div>

              {/* PROPERTY TYPE */}
              <div>
                <Typography variant="body2">Property Type</Typography>

                <FormGroup className="chk-property">
                  {[
                    "Apartment",
                    "Independent House/Villa",
                    "Gated Community Villa",
                    "Standalone Building",
                  ].map((item) => (
                    <FormControlLabel
                      key={item}
                      className="property-tp"
                      label={item}
                      control={
                        <Checkbox
                          checked={propertyType.includes(item)}
                          onChange={(e) =>
                            handleMultiple(
                              item,
                              propertyType,
                              setPropertyType,
                              e.target.checked,
                            )
                          }
                        />
                      }
                    />
                  ))}
                </FormGroup>
              </div>

              {/* PARKING */}
              <div>
                <Typography variant="body2">Parking</Typography>

                <FormGroup className="park">
                  {["Full", "Semi"].map((item) => (
                    <FormControlLabel
                      key={item}
                      className="pak"
                      label={item}
                      control={
                        <Checkbox
                          checked={parking.includes(item)}
                          onChange={(e) =>
                            handleMultiple(
                              item,
                              parking,
                              setParking,
                              e.target.checked,
                            )
                          }
                        />
                      }
                    />
                  ))}
                </FormGroup>
              </div>
            </div>
          )}

          {/* PREMIUM FILTERS */}
          {tab === 1 && (
            <div>
              <div>
                <Button
                  startIcon={<RotateCcw size={12} />}
                  onClick={handleReset}
                  color="inherit"
                  className="reset"
                >
                  Reset
                </Button>
              </div>

              {/* BUILT UP AREA */}
              <div className="slide-label">
                Built Up Area (sq. ft.):
                <span>{formatSquare(square[0])}</span>
                to
                <span>{formatSquare(square[1])}</span>
              </div>

              <Slider
                value={square}
                onChange={(e, newValue) => setSquare(newValue)}
                min={0}
                max={100000}
                step={200}
                valueLabelDisplay="auto"
                valueLabelFormat={formatSquare}
                className="range"
                color="primary"
              />

              {/* PROPERTY AGE */}
              <div>
                <Typography variant="body2">Property Age</Typography>

                <FormGroup className="property-age">
                  {["< 1 Year", "< 3 Year", "< 5 Year", "< 10 Year"].map(
                    (item) => (
                      <FormControlLabel
                        key={item}
                        label={item}
                        control={
                          <Checkbox
                            checked={propertyAge.includes(item)}
                            onChange={(e) =>
                              handleMultiple(
                                item,
                                propertyAge,
                                setPropertyAge,
                                e.target.checked,
                              )
                            }
                          />
                        }
                      />
                    ),
                  )}
                </FormGroup>
              </div>

              {/* SHOW ONLY */}
              <div>
                <Typography variant="body2">Show Only</Typography>

                <div className="photo-btns">
                  {["With Photo", "Gym"].map((item) => (
                    <Button
                      key={item}
                      variant={
                        showOnly.includes(item) ? "contained" : "outlined"
                      }
                      className="show-btn"
                      onClick={() =>
                        handleMultiple(
                          item,
                          showOnly,
                          setShowOnly,
                          !showOnly.includes(item),
                        )
                      }
                    >
                      {item}
                    </Button>
                  ))}
                </div>
              </div>

              {/* BATHROOM */}
              <div>
                <Typography className="bath" variant="body2">
                  Bathroom
                </Typography>

                <RadioGroup
                  className="bathroom"
                  value={bathroom}
                  onChange={(e) => setBathroom(e.target.value)}
                >
                  <FormControlLabel
                    value="1 or more"
                    control={<Radio />}
                    label="1 or more"
                  />

                  <FormControlLabel
                    value="2 or more"
                    control={<Radio />}
                    label="2 or more"
                  />

                  <FormControlLabel
                    value="3 or more"
                    control={<Radio />}
                    label="3 or more"
                  />
                </RadioGroup>
              </div>

              {/* REMOVE SEEN */}
              <div>
                <FormControlLabel
                  className="chk-prop"
                  control={
                    <Checkbox
                      checked={removeSeen}
                      onChange={(e) => setRemoveSeen(e.target.checked)}
                    />
                  }
                  label="Remove Seen Properties"
                />
              </div>

              {/* FLOORS */}
              <div>
                <Typography variant="body2">Floors</Typography>

                <ButtonGroup className="floor-btns">
                  {[
                    "Ground",
                    "1 to 3",
                    "4 to 6",
                    "7 to 9",
                    "10 & above",
                    "Custom",
                  ].map((item) => (
                    <Button
                      key={item}
                      variant={floors.includes(item) ? "contained" : "outlined"}
                      className="floor-btn"
                      onClick={() =>
                        handleMultiple(
                          item,
                          floors,
                          setFloors,
                          !floors.includes(item),
                        )
                      }
                    >
                      {item}
                    </Button>
                  ))}
                </ButtonGroup>
              </div>
            </div>
          )}
        </div>
        <div className="property-right">
        <House />
        </div>
      </div>
    </div>
  );
}

export default Property;
