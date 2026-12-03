
import React, { useState } from 'react';
import './TableInfo.styles.scss';
import { Tab, Tabs, Typography } from '@mui/material';

function TableInfo() {
  const [value, setValue] = useState(0);

  const tabNames = [
    'Properties & Flats for Sale',
    'Flats for Rent',
    'PG / Hostels',
    'Flatmates',
    'Miscellaneous',
    'Commercial',
    'New Projects & Plots',
    'City Real Estate'
  ];

  // 15 headings for each tab
  const headings = [
    // 1. SALE
    [
      'Bangalore', 'Koramangala', 'Marathahalli', 'Whitefield',
      'Electronic City', 'HSR Layout', 'Sarjapur Road',
      'Hyderabad', 'Gachibowli', 'Madhapur', 'Kondapur',
      'Mumbai', 'Andheri', 'Pune', 'Chennai'
    ],

    // 2. RENT
    [
      'Bangalore', 'Whitefield', 'Marathahalli', 'Electronic City',
      'Koramangala', 'HSR Layout', 'Hyderabad', 'Gachibowli',
      'Madhapur', 'Kondapur', 'Kukatpally', 'Mumbai',
      'Andheri', 'Chennai', 'Pune'
    ],

    // 3. PG
    [
      'Bangalore', 'Whitefield', 'Marathahalli', 'Koramangala',
      'Electronic City', 'HSR Layout', 'Hyderabad', 'Gachibowli',
      'Madhapur', 'Kondapur', 'Kukatpally', 'Mumbai',
      'Andheri', 'Chennai', 'Pune'
    ],

    // 4. FLATMATES
    [
      'Bangalore', 'Whitefield', 'Marathahalli', 'Koramangala',
      'Electronic City', 'HSR Layout', 'Hyderabad', 'Gachibowli',
      'Madhapur', 'Kondapur', 'Kukatpally', 'Mumbai',
      'Andheri', 'Chennai', 'Pune'
    ],

    // 5. MISCELLANEOUS
    [
      'Packers and Movers', 'Rental Agreement', 'Home Painting',
      'Home Cleaning', 'Property Management', 'Home Loans',
      'Interior Design', 'Plumbing Services', 'Electrical Services',
      'Pest Control', 'Carpentry Services', 'Home Renovation',
      'Property Verification', 'Tenant Verification',
      'Home Maintenance'
    ],

    // 6. COMMERCIAL
    [
      'Bangalore', 'Whitefield', 'Electronic City', 'Koramangala',
      'Hyderabad', 'Gachibowli', 'Madhapur', 'HITEC City',
      'Mumbai', 'Andheri', 'Powai', 'Thane',
      'Pune', 'Chennai', 'Delhi'
    ],

    // 7. PROJECTS AND PLOTS
    [
      'Bangalore', 'Whitefield', 'Sarjapur Road', 'Devanahalli',
      'Hyderabad', 'Kokapet', 'Tellapur', 'Narsingi',
      'Mumbai', 'Thane', 'Navi Mumbai', 'Panvel',
      'Pune', 'Chennai', 'Gurgaon'
    ],

    // 8. CITY REAL ESTATE
    [
      'Bangalore', 'Hyderabad', 'Mumbai', 'Chennai',
      'Pune', 'Delhi', 'Gurgaon', 'Noida',
      'Kolkata', 'Ahmedabad', 'Jaipur', 'Kochi',
      'Coimbatore', 'Lucknow', 'Visakhapatnam'
    ]
  ];

  // 15 text items under every heading
  const details = [
    // 1. PROPERTIES FOR SALE
    [
      'Residential flats for sale in {name}',
      'Apartments for sale in {name}',
      'Independent houses in {name}',
      'Luxury homes in {name}',
      'Affordable properties in {name}',
      'Ready-to-move flats in {name}',
      'Under-construction properties in {name}',
      '2 BHK apartments in {name}',
      '3 BHK apartments in {name}',
      '4 BHK apartments in {name}',
      'Villas for sale in {name}',
      'Gated community homes in {name}',
      'New residential properties in {name}',
      'Premium apartments in {name}',
      'Residential investment properties in {name}'
    ],

    // 2. FLATS FOR RENT
    [
      '1 BHK flats for rent in {name}',
      '2 BHK flats for rent in {name}',
      '3 BHK flats for rent in {name}',
      '4 BHK flats for rent in {name}',
      'Fully furnished flats in {name}',
      'Semi-furnished flats in {name}',
      'Unfurnished flats in {name}',
      'Family apartments in {name}',
      'Bachelor-friendly flats in {name}',
      'Affordable rental homes in {name}',
      'Luxury apartments for rent in {name}',
      'Gated community flats in {name}',
      'Ready-to-move rental flats in {name}',
      'Pet-friendly apartments in {name}',
      'Flats near offices in {name}'
    ],

    // 3. PG / HOSTELS
    [
      'Boys PG accommodation in {name}',
      'Girls PG accommodation in {name}',
      'Unisex PG accommodation in {name}',
      'Single-sharing PG rooms in {name}',
      'Double-sharing PG rooms in {name}',
      'Triple-sharing PG rooms in {name}',
      'PG with food facilities in {name}',
      'PG without food facilities in {name}',
      'AC PG rooms in {name}',
      'Non-AC PG rooms in {name}',
      'Budget-friendly PG rooms in {name}',
      'Luxury PG accommodation in {name}',
      'Student hostels in {name}',
      'Working professionals PG in {name}',
      'PG near colleges and offices in {name}'
    ],

    // 4. FLATMATES
    [
      'Male flatmates in {name}',
      'Female flatmates in {name}',
      'Roommates for students in {name}',
      'Roommates for professionals in {name}',
      'Single room sharing in {name}',
      'Double room sharing in {name}',
      'Shared 2 BHK apartments in {name}',
      'Shared 3 BHK apartments in {name}',
      'Furnished shared flats in {name}',
      'Unfurnished shared flats in {name}',
      'Affordable shared accommodation in {name}',
      'Flatmates near colleges in {name}',
      'Flatmates near IT parks in {name}',
      'Private rooms in shared apartments in {name}',
      'Family-friendly shared accommodation in {name}'
    ],

    // 5. MISCELLANEOUS
    [
      'Professional services available for {name}',
      'Affordable service packages for {name}',
      'Experienced service providers for {name}',
      'Home service booking options for {name}',
      'Online service assistance for {name}',
      'Verified professionals for {name}',
      'Residential service options for {name}',
      'Convenient appointment booking for {name}',
      'Professional consultation for {name}',
      'Maintenance support for {name}',
      'Home improvement solutions for {name}',
      'Reliable local service providers for {name}',
      'Doorstep assistance for {name}',
      'Affordable maintenance packages for {name}',
      'Customer support and assistance for {name}'
    ],

    // 6. COMMERCIAL
    [
      'Office space for rent in {name}',
      'Commercial property for sale in {name}',
      'Co-working spaces in {name}',
      'Retail shops for rent in {name}',
      'Showrooms for rent in {name}',
      'Commercial buildings in {name}',
      'Warehouse spaces in {name}',
      'Industrial properties in {name}',
      'Furnished office spaces in {name}',
      'Unfurnished office spaces in {name}',
      'Small business spaces in {name}',
      'Large office spaces in {name}',
      'Commercial investment properties in {name}',
      'Business centres in {name}',
      'Commercial properties near main roads in {name}'
    ],

    // 7. NEW PROJECTS & PLOTS
    [
      'New residential projects in {name}',
      'Upcoming apartment projects in {name}',
      'Luxury housing projects in {name}',
      'Affordable housing projects in {name}',
      'Ready-to-move projects in {name}',
      'Under-construction projects in {name}',
      'Gated community projects in {name}',
      'Residential plots in {name}',
      'Villa projects in {name}',
      'Independent house projects in {name}',
      'Premium apartment developments in {name}',
      'New township projects in {name}',
      'Investment plots in {name}',
      'Residential land for sale in {name}',
      'New builder projects in {name}'
    ],

    // 8. CITY REAL ESTATE
    [
      'Real estate market in {name}',
      'Property prices in {name}',
      'Residential areas in {name}',
      'Popular localities in {name}',
      'Property investment in {name}',
      'Rental market in {name}',
      'Luxury property market in {name}',
      'Affordable housing in {name}',
      'Residential developments in {name}',
      'Commercial real estate in {name}',
      'Property market trends in {name}',
      'Infrastructure developments in {name}',
      'Properties near metro stations in {name}',
      'Real estate investment opportunities in {name}',
      'Residential communities in {name}'
    ]
  ];

  return (
    <div className="table-info">

      <Tabs
        className="main-tabs"
        value={value}
        onChange={(event, newValue) => setValue(newValue)}
        variant="scrollable"
        scrollButtons="auto"
      >
        {tabNames.map((name, index) => (
          <Tab key={index} label={name} />
        ))}
      </Tabs>

      <div className="tab-content">
        <div className="main-rentInfo">

          {headings[value].map((heading, index) => (
            <div className="rent-city" key={index}>

              <Typography className="city-title">
                {heading}
              </Typography>

              <div className="city-links">
                {details[value].map((item, i) => (
                  <Typography
                    variant="body2"
                    className="city-link"
                    key={i}
                  >
                    {item.replaceAll('{name}', heading)}
                  </Typography>
                ))}
              </div>

            </div>
          ))}

        </div>
      </div>

    </div>
  );
}

export default TableInfo;
