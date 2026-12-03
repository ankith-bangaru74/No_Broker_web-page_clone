import React, { useRef, useState } from "react";
import "./House.styles.scss";
import { Search, RotateCcw, MapPin, IndianRupee, Heart, } from "lucide-react";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { IconButton } from "@mui/material";
import { CardMedia ,Typography,Button,Select,MenuItem , FormControl,} from "@mui/material";
import { useLocation } from "react-router-dom";
import {
  Bath,
  Compass,
  Hotel,
  CircleParking
} from "lucide-react";
function House() {


const projects = [

  {
    id: 2,
    name: "Godrej Madison Avenue",
    location: "Kokapet, Hyderabad",
    price: "₹2.34 Cr – ₹3.34 Cr",
    image: "https://gplwebsitecdnblob.blob.core.windows.net/godrej-cdn/Images/78ec9673-b486-41d2-821c-aaf9db9068b6.webp"
  },
  {
    id: 3,
    name: "Prestige Spring Heights",
    location: "Budvel, Hyderabad",
    price: "₹1.35 Cr – ₹3.10 Cr",
    image: "https://fbp-websites.s3.ap-southeast-2.amazonaws.com/live/Properties_Images/Prestige_Spring_Heights/1280x880_499_Prestige_Spring_Heights_Baner_04b4b527e1.jpg"
  },
  {
    id: 4,
    name: "The Prestige City",
    location: "Rajendra Nagar, Hyderabad",
    price: "₹1.40 Cr – ₹5 Cr+",
    image: "https://preossdev.s3.ap-south-1.amazonaws.com/projectgallery/e2331e3d-0789-49da-9041-191dd98279e2.webp"
  },
  {
    id: 5,
    name: "Aparna Zenon",
    location: "Puppalaguda, Hyderabad",
    price: "₹90 L – ₹1.80 Cr",
    image: "https://www.constructionweekonline.in/cloud/2022/01/21/Aparna-Zenon-_Project-View.jpg"
  },
  {
    id: 6,
    name: "Aparna Synergy",
    location: "Gandimaisamma, Hyderabad",
    price: "₹70 L – ₹1.50 Cr",
    image: "https://www.aparnaconstructions.com/_next/image?q=75&url=https%3A%2F%2Fd2tdzhum1kggza.cloudfront.net%2Fprojects%2F91b2dfe4-e2b8-4436-bb7d-203621004d60%2Fcarousel-desktop-1753716767158-2-Synergy_2.webp&w=1920"
  },
  {
    id: 7,
    name: "ASBL Broadway",
    location: "Financial District, Hyderabad",
    price: "₹1.99 Cr onwards",
    image: "https://manthaassociates.com/images/projects/asbl-broadway/asbl-broadway-1.jpg"
  },
  {
    id: 8,
    name: "Sattva Lago",
    location: "Neopolis, Hyderabad",
    price: "₹3.74 Cr onwards",
    image: "https://assets.zyrosite.com/cdn-cgi/image/format%3Dauto%2Cw%3D1920%2Cfit%3Dcrop/SgCNG5glXu474Qdj/sattva-lago-11-GuLkeuLV9OqZ0FNU.png"
  },
  {
    id: 9,
    name: "Brigade Gateway",
    location: "Neopolis, Hyderabad",
    price: "₹4.90 Cr onwards",
    image: "https://d1di04ifehjy6m.cloudfront.net/media/filer_public/03/1f/031f73b4-8442-4633-a243-2126efa25f17/768x682_6_1.webp"
  },
  {
    id: 10,
    name: "Prestige Clairemont",
    location: "Kokapet, Hyderabad",
    price: "₹3.60 Cr onwards",
    image: "https://dsc1bri60i31v.cloudfront.net/projectgallery/188ee253-7520-4a92-8236-80b2de568119.webp"
  },

  {
    id: 14,
    name: "My Home Grava",
    location: "Kokapet, Hyderabad",
    price: "₹5.24 Cr onwards",
    image: "https://housing-images.n7net.in/4f2250e8/2b1d673cef277efa21142b896392b9a1/v0/large/my_home_grava_residences-kokapet-hyderabad-my_home_constructions_pvt_ltd.jpeg"
  },
  {
    id: 15,
    name: "My Home Vyoma",
    location: "Financial District, Hyderabad",
    price: "₹2.90 Cr onwards",
    image: "https://static.squareyards.com/resources/images/hyderabad/project-image/my-home-vyoma-project-project-large-image1-7625-opt-c600777d-fca2-47f6-a30a-2895b33a8e28.jpg?aio=w-237%3Bh-207%3Bcrop%3B"
  }
];


    const [favarite , setFavarite ] = useState(false)
      const { state } = useLocation();
      const [sortBy , setSortBy ] = useState('default')
      const [city , setCity ] = useState(state?.city || 'Hyderebad')
      const projectRef = useRef()

      const scrollProjects = (direction) => {
        projectRef.current?.scrollBy({
          left: direction === "right" ? 250 : -250,
           behavior: "smooth",
        })
      }
  return (
    <div className="right-side-scroll" >
      <div className="top-main">
        <div className="place-top">
          <Typography>
            Home / {city},{city}Buss...
          </Typography>
          <div className="sort">
            <Typography>Sort by:</Typography>
            <FormControl>
              <Select
                displayEmpty
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <MenuItem value="default">NO Broker Rank</MenuItem>
                <MenuItem value="Posted On Newest(first)">
                  Posted On Newest(first)
                </MenuItem>
                <MenuItem value="Posted On Oldest(first)">
                  Posted On Oldest(first)
                </MenuItem>
                <MenuItem value="Price(low to high)">
                  Price(low to high)
                </MenuItem>
                <MenuItem value="Price(high to low)">
                  Price(high to low)
                </MenuItem>
                <MenuItem value="Available from(Earliest Frist)">
                  Available from(Earliest Frist)
                </MenuItem>
                <MenuItem value="Available from(oldliest Frist)">
                  Available from(oldliest Frist)
                </MenuItem>
              </Select>
            </FormControl>
          </div>
        </div>
        <Typography className="top-palace-text" variant="body1">
          2 - 3 BHK Fully Furnished Flats, Houes for Sale Within 2 Lacs to 10
          Crores in HIC Green Avenu...
        </Typography>
      </div>
      <div className="main-boxs" >
      <div className="scound-top">
        <Typography>4BHK House For Sale Gachibowli</Typography>
        <div className="independed">
          <Typography variant="body2">
            Independent House, Tenali Rd, near Vignan college
          </Typography>
          <Typography>
            <MapPin size={12} /> Explore Nerby
          </Typography>
        </div>
      </div>
      <div className="btn-places">
        <Button>
          <IndianRupee className="rupe" color="white" size={17} />
        </Button>
        <hr color="gray" />
        <Button color="black">₹ 76 Lacs Non-negotiable</Button>
        <hr color="gray" />
        <Button color="black">₹ 43,559/Month Estimated EMI</Button>
        <hr color="gray" />
        <Button color="black">1,625 Sq.Ft</Button>
      </div>
      <div className="place-box">
        <div>
        <CardMedia 
        component='img'
        image='https://images.nobroker.in/images/8a9fa08493e875710193e8c4b4f91e81/8a9fa08493e875710193e8c4b4f91e81_40256_187775_medium.jpg'
        alt="house"
        className="houses-img"
        />
        </div>
        <div className="whole-info">
        <div className="icons-text">

<div className="info-box">
  <Compass size={20} />
  <div className="info-text">
    <Typography>Facing</Typography>
    <Typography className="info-value">Don't Know</Typography>
  </div>
</div>

<div className="info-box">
  <Hotel size={20} />
  <div className="info-text">
    <Typography>Apartment Type</Typography>
    <Typography className="info-value">3 BHK</Typography>
  </div>
</div>

<div className="info-box">
  <Bath size={20} />
  <div className="info-text">
    <Typography>Bathrooms</Typography>
    <Typography className="info-value">3</Typography>
  </div>
</div>

<div className="info-box">
  <CircleParking size={20} />
  <div className="info-text">
    <Typography>Parking</Typography>
    <Typography className="info-value">Car</Typography>
  </div>
</div>

        </div>
        <div className="details">
        <div className="owner">
        <Button variant="contained"  color="error"> 
              Get Owener Details
        </Button>
        </div>
        <div className="fav" onClick={() => setFavarite(!favarite)}>
             <Heart 
             size={22}
             fill={favarite ? "red" : 'none'}
             color={favarite ? "red" : 'gray'}
             />
       
        </div>
        </div>
        </div>
        </div>
      </div>
      <div className="main-boxs" >
      <div className="scound-top">
        <Typography>Commercial Property in Dlf Cyber City, Hyderabad for sale
</Typography>
        <div className="independed">
          <Typography variant="body2">
            Vivenza, DLF and Sandhya Convention

          </Typography>
          <Typography>
            <MapPin size={12} /> Explore Nerby
          </Typography>
        </div>
      </div>
      <div className="btn-places">
        <Button>
          <IndianRupee className="rupe" color="white" size={17} />
        </Button>
        <hr color="gray" />
        <Button color="black">₹ 12.5 Crores
8,013 / Sq.Ft</Button>
        <hr color="gray" />
        <Button color="black">₹ 9.39 Lacs/Month
Estimated EMI</Button>
        <hr color="gray" />
        <Button color="black">15,600Sq.Ft
Built Up Area</Button>
      </div>
      <div className="place-box">
        <div>
        <CardMedia 
        component='img'
        image='https://images.nobroker.in/images/8a9fa18596dc3aad0196dc693fb30abb/8a9fa18596dc3aad0196dc693fb30abb_28428_705889_medium.jpg'
        alt="house"
        className="houses-img"
        />
        </div>
        <div className="whole-info">
        <div className="icons-text">

<div className="info-box">
  <Compass size={20} />
  <div className="info-text">
    <Typography>Facing</Typography>
    <Typography className="info-value">Don't Know</Typography>
  </div>
</div>

<div className="info-box">
  <Hotel size={20} />
  <div className="info-text">
    <Typography>Apartment Type</Typography>
    <Typography className="info-value">3 BHK</Typography>
  </div>
</div>

<div className="info-box">
  <Bath size={20} />
  <div className="info-text">
    <Typography>Bathrooms</Typography>
    <Typography className="info-value">3</Typography>
  </div>
</div>

<div className="info-box">
  <CircleParking size={20} />
  <div className="info-text">
    <Typography>Parking</Typography>
    <Typography className="info-value">Car</Typography>
  </div>
</div>

        </div>
        <div className="details">
        <div className="owner">
        <Button variant="contained"  color="error"> 
              Get Owener Details
        </Button>
        </div>
        <div className="fav" onClick={() => setFavarite(!favarite)}>
             <Heart 
             size={22}
             fill={favarite ? "red" : 'none'}
             color={favarite ? "red" : 'gray'}
             />
       
        </div>
        </div>
        </div>
        </div>
      </div>
   <div className="project-slider">
      <IconButton className="project-arrow left-arrow" onClick={() => scrollProjects("left")}>
        <ChevronLeftIcon  />
      </IconButton>
      <div className="whole-project" ref={projectRef}>
    {projects.map((project) => (
        <div className="card-projects" key={project.id}>
           <CardMedia 
           component='img'
           image={project.image}
           alt="project"
           className="projext-img"
           />
           <div className="card-content" >
                <Typography>
                  {project.name}
                </Typography>
                <Typography>
                  {project.price}
                </Typography>
                <Button variant="contained" >
                  View
                </Button>
           </div>
        </div>
    ))}
      </div>
      <IconButton className="project-arrow right-arrow" onClick={() => scrollProjects("right")}>
    <ChevronRightIcon />
      </IconButton>
         </div>

      <div className="main-boxs" >
      <div className="scound-top">
        <Typography>4BHK House For Sale Gachibowli</Typography>
        <div className="independed">
          <Typography variant="body2">
            Independent House, Tenali Rd, near Vignan college
          </Typography>
          <Typography>
            <MapPin size={12} /> Explore Nerby
          </Typography>
        </div>
      </div>
      <div className="btn-places">
        <Button>
          <IndianRupee className="rupe" color="white" size={17} />
        </Button>
        <hr color="gray" />
        <Button color="black">₹ 76 Lacs Non-negotiable</Button>
        <hr color="gray" />
        <Button color="black">₹ 43,559/Month Estimated EMI</Button>
        <hr color="gray" />
        <Button color="black">1,625 Sq.Ft</Button>
      </div>
      <div className="place-box">
        <div>
        <CardMedia 
        component='img'
        image='https://images.nobroker.in/images/8a9fa08493e875710193e8c4b4f91e81/8a9fa08493e875710193e8c4b4f91e81_40256_187775_medium.jpg'
        alt="house"
        className="houses-img"
        />
        </div>
        <div className="whole-info">
        <div className="icons-text">

<div className="info-box">
  <Compass size={20} />
  <div className="info-text">
    <Typography>Facing</Typography>
    <Typography className="info-value">Don't Know</Typography>
  </div>
</div>

<div className="info-box">
  <Hotel size={20} />
  <div className="info-text">
    <Typography>Apartment Type</Typography>
    <Typography className="info-value">3 BHK</Typography>
  </div>
</div>

<div className="info-box">
  <Bath size={20} />
  <div className="info-text">
    <Typography>Bathrooms</Typography>
    <Typography className="info-value">3</Typography>
  </div>
</div>

<div className="info-box">
  <CircleParking size={20} />
  <div className="info-text">
    <Typography>Parking</Typography>
    <Typography className="info-value">Car</Typography>
  </div>
</div>

        </div>
        <div className="details">
        <div className="owner">
        <Button variant="contained"  color="error"> 
              Get Owener Details
        </Button>
        </div>
        <div className="fav" onClick={() => setFavarite(!favarite)}>
             <Heart 
             size={22}
             fill={favarite ? "red" : 'none'}
             color={favarite ? "red" : 'gray'}
             />
       
        </div>
        </div>
        </div>
        </div>
        {/* HOUSE 6 - NALLAGANDLA */}
<div className="main-boxs">
  <div className="scound-top">
    <Typography>3BHK Apartment For Sale Nallagandla</Typography>
    <div className="independed">
      <Typography variant="body2">
        HUDA Residential Layout, Nallagandla, Hyderabad
      </Typography>
      <Typography><MapPin size={12} /> Explore Nerby</Typography>
    </div>
  </div>

  <div className="btn-places">
    <Button>
      <IndianRupee className="rupe" color="white" size={17} />
    </Button>
    <hr color="gray" />
    <Button color="black">₹ 1.05 Crores</Button>
    <hr color="gray" />
    <Button color="black">₹ 59,700/Month Estimated EMI</Button>
    <hr color="gray" />
    <Button color="black">1,900 Sq.Ft</Button>
  </div>

  <div className="place-box">
    <div>
      <CardMedia
        component="img"
        image="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
        alt="Nallagandla apartment"
        className="houses-img"
      />
    </div>

    <div className="whole-info">
      <div className="icons-text">
        <div className="info-box">
          <Compass size={20} />
          <div className="info-text">
            <Typography>Facing</Typography>
            <Typography className="info-value">North-East</Typography>
          </div>
        </div>

        <div className="info-box">
          <Hotel size={20} />
          <div className="info-text">
            <Typography>Apartment Type</Typography>
            <Typography className="info-value">3 BHK</Typography>
          </div>
        </div>

        <div className="info-box">
          <Bath size={20} />
          <div className="info-text">
            <Typography>Bathrooms</Typography>
            <Typography className="info-value">3</Typography>
          </div>
        </div>

        <div className="info-box">
          <CircleParking size={20} />
          <div className="info-text">
            <Typography>Parking</Typography>
            <Typography className="info-value">Car</Typography>
          </div>
        </div>
      </div>

      <div className="details">
        <div className="owner">
          <Button variant="contained" color="error">
            Get Owner Details
          </Button>
        </div>

        <div className="fav" onClick={() => setFavarite(!favarite)}>
          <Heart
            size={22}
            fill={favarite ? "red" : "none"}
            color={favarite ? "red" : "gray"}
          />
        </div>
      </div>
    </div>
  </div>
</div>


{/* HOUSE 7 - AMEERPET */}
<div className="main-boxs">
  <div className="scound-top">
    <Typography>2BHK Flat For Sale Ameerpet</Typography>
    <div className="independed">
      <Typography variant="body2">
        SR Nagar Colony, Ameerpet, Hyderabad
      </Typography>
      <Typography><MapPin size={12} /> Explore Nerby</Typography>
    </div>
  </div>

  <div className="btn-places">
    <Button>
      <IndianRupee className="rupe" color="white" size={17} />
    </Button>
    <hr color="gray" />
    <Button color="black">₹ 62 Lacs</Button>
    <hr color="gray" />
    <Button color="black">₹ 35,200/Month Estimated EMI</Button>
    <hr color="gray" />
    <Button color="black">1,180 Sq.Ft</Button>
  </div>

  <div className="place-box">
    <div>
      <CardMedia
        component="img"
        image="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=80"
        alt="Ameerpet apartment"
        className="houses-img"
      />
    </div>

    <div className="whole-info">
      <div className="icons-text">
        <div className="info-box">
          <Compass size={20} />
          <div className="info-text">
            <Typography>Facing</Typography>
            <Typography className="info-value">West</Typography>
          </div>
        </div>

        <div className="info-box">
          <Hotel size={20} />
          <div className="info-text">
            <Typography>Apartment Type</Typography>
            <Typography className="info-value">2 BHK</Typography>
          </div>
        </div>

        <div className="info-box">
          <Bath size={20} />
          <div className="info-text">
            <Typography>Bathrooms</Typography>
            <Typography className="info-value">2</Typography>
          </div>
        </div>

        <div className="info-box">
          <CircleParking size={20} />
          <div className="info-text">
            <Typography>Parking</Typography>
            <Typography className="info-value">Bike</Typography>
          </div>
        </div>
      </div>

      <div className="details">
        <div className="owner">
          <Button variant="contained" color="error">
            Get Owner Details
          </Button>
        </div>

        <div className="fav" onClick={() => setFavarite(!favarite)}>
          <Heart
            size={22}
            fill={favarite ? "red" : "none"}
            color={favarite ? "red" : "gray"}
          />
        </div>
      </div>
    </div>
  </div>
</div>


{/* HOUSE 8 - NARSINGI */}
<div className="main-boxs">
  <div className="scound-top">
    <Typography>5BHK Luxury Villa For Sale Narsingi</Typography>
    <div className="independed">
      <Typography variant="body2">
        Narsingi Main Road, Narsingi, Hyderabad
      </Typography>
      <Typography><MapPin size={12} /> Explore Nerby</Typography>
    </div>
  </div>

  <div className="btn-places">
    <Button>
      <IndianRupee className="rupe" color="white" size={17} />
    </Button>
    <hr color="gray" />
    <Button color="black">₹ 3.25 Crores</Button>
    <hr color="gray" />
    <Button color="black">₹ 1,84,700/Month Estimated EMI</Button>
    <hr color="gray" />
    <Button color="black">3,600 Sq.Ft</Button>
  </div>

  <div className="place-box">
    <div>
      <CardMedia
        component="img"
        image="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80"
        alt="Narsingi luxury villa"
        className="houses-img"
      />
    </div>

    <div className="whole-info">
      <div className="icons-text">
        <div className="info-box">
          <Compass size={20} />
          <div className="info-text">
            <Typography>Facing</Typography>
            <Typography className="info-value">North</Typography>
          </div>
        </div>

        <div className="info-box">
          <Hotel size={20} />
          <div className="info-text">
            <Typography>Apartment Type</Typography>
            <Typography className="info-value">5 BHK</Typography>
          </div>
        </div>

        <div className="info-box">
          <Bath size={20} />
          <div className="info-text">
            <Typography>Bathrooms</Typography>
            <Typography className="info-value">5</Typography>
          </div>
        </div>

        <div className="info-box">
          <CircleParking size={20} />
          <div className="info-text">
            <Typography>Parking</Typography>
            <Typography className="info-value">2 Cars</Typography>
          </div>
        </div>
      </div>

      <div className="details">
        <div className="owner">
          <Button variant="contained" color="error">
            Get Owner Details
          </Button>
        </div>

        <div className="fav" onClick={() => setFavarite(!favarite)}>
          <Heart
            size={22}
            fill={favarite ? "red" : "none"}
            color={favarite ? "red" : "gray"}
          />
        </div>
      </div>
    </div>
  </div>
</div>


{/* HOUSE 10 - HAFEEZPET */}
<div className="main-boxs">
  <div className="scound-top">
    <Typography>2BHK Apartment For Sale Hafeezpet</Typography>
    <div className="independed">
      <Typography variant="body2">
        Hafeezpet Main Road, Hafeezpet, Hyderabad
      </Typography>
      <Typography><MapPin size={12} /> Explore Nerby</Typography>
    </div>
  </div>

  <div className="btn-places">
    <Button>
      <IndianRupee className="rupe" color="white" size={17} />
    </Button>
    <hr color="gray" />
    <Button color="black">₹ 58 Lacs</Button>
    <hr color="gray" />
    <Button color="black">₹ 33,000/Month Estimated EMI</Button>
    <hr color="gray" />
    <Button color="black">1,100 Sq.Ft</Button>
  </div>

  <div className="place-box">
    <div>
      <CardMedia
        component="img"
        image="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=80"
        alt="Hafeezpet apartment"
        className="houses-img"
      />
    </div>

    <div className="whole-info">
      <div className="icons-text">
        <div className="info-box">
          <Compass size={20} />
          <div className="info-text">
            <Typography>Facing</Typography>
            <Typography className="info-value">East</Typography>
          </div>
        </div>

        <div className="info-box">
          <Hotel size={20} />
          <div className="info-text">
            <Typography>Apartment Type</Typography>
            <Typography className="info-value">2 BHK</Typography>
          </div>
        </div>

        <div className="info-box">
          <Bath size={20} />
          <div className="info-text">
            <Typography>Bathrooms</Typography>
            <Typography className="info-value">2</Typography>
          </div>
        </div>

        <div className="info-box">
          <CircleParking size={20} />
          <div className="info-text">
            <Typography>Parking</Typography>
            <Typography className="info-value">Car</Typography>
          </div>
        </div>
      </div>

      <div className="details">
        <div className="owner">
          <Button variant="contained" color="error">
            Get Owner Details
          </Button>
        </div>

        <div className="fav" onClick={() => setFavarite(!favarite)}>
          <Heart
            size={22}
            fill={favarite ? "red" : "none"}
            color={favarite ? "red" : "gray"}
          />
        </div>
      </div>
    </div>
  </div>
</div>
      </div>
      
    </div>
  );
}

export default House;
