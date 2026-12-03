import React from 'react'
import './Offer.styles.scss'

import {
 Box,
  Avatar,
  Button,
  CardContent,
  CardMedia,

  Chip,

  Rating,

  Typography,
} from "@mui/material";
import { useRef, useState } from 'react';
import { IconButton } from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

import TableInfo from '../TableInfo/TableInfo';
function Offer() {
  const reviewRef = useRef(null)
const buyLinks = [
  { name: 'Property Legal Services', url: 'https://www.nobroker.in/legal-services' },
  { name: 'Interiors', url: 'https://www.nobroker.in/interiors/' },
  { name: 'Sale Agreement', url: 'https://www.nobroker.in/sales-agreement' },
  { name: "NoBroker For NRI's", url: 'https://www.nobroker.in/prophub/nris/properties-in-india/' },
  { name: 'New Builder Project', url: 'https://www.nobroker.in/builder-list?action=builderCitySelect' },
  { name: 'Home Loan EMI Calculator', url: 'https://www.nobroker.in/home-loan/home-loan-eligibility-calculator-insights/' },
  { name: 'Home Loan Balance Transfer', url: 'https://www.nobroker.in/home-loan/balance-transfer/' },
  { name: 'Home Loan Eligibility Calculator', url: 'https://www.nobroker.in/home-loan/home-loan-eligibility-calculator-insights/' },
  { name: 'Apply Home Loan', url: 'https://www.nobroker.in/home-loan/' },
  { name: 'Compare Home Loan Interest', url: 'https://www.nobroker.in/home-loan/compare-interest-rates' },
  { name: 'Property Buyers Forum', url: 'https://www.nobroker.in/forum/buy-sell-queries/' },
  { name: 'Property Buyers Guide', url: 'https://www.nobroker.in/blog/buyers-guide/' },
  { name: 'Property Seller Guide', url: 'https://www.nobroker.in/blog/sellers-guide/' },
  { name: 'Home Loan Guide', url: 'https://www.nobroker.in/blog/home-loan-tips/' },
  { name: 'Home Loan Queries', url: 'https://www.nobroker.in/forum/finance-queries/housing-loan/' },
  { name: 'Home Renovation Guide', url: 'https://www.nobroker.in/blog/renovation-tips/' },
  { name: 'Home Renovation Queries', url: 'https://www.nobroker.in/forum/interior-design-queries/home-renovation/' },
  { name: 'Interior Design Tips', url: 'https://www.nobroker.in/blog/interior-design-tips/' },
  { name: 'Interior Design Queries', url: 'https://www.nobroker.in/forum/interior-design-queries/' },
  { name: 'NRI Real Estate Guide', url: 'https://www.nobroker.in/blog/nri-real-estate-guide/' },
  { name: 'NRI Real Estate Queries', url: 'https://www.nobroker.in/forum/nri-real-estate-queries/' },
  { name: 'Real Estate Vastu Guide', url: 'https://www.nobroker.in/blog/vastu-tips/' },
  { name: 'Personal Loan Guide', url: 'https://www.nobroker.in/blog/cash-loan/' },
  { name: 'Personal Loan Queries', url: 'https://www.nobroker.in/forum/finance-queries/personal-loan/' },
  { name: 'Bill Payment Guide', url: 'https://www.nobroker.in/blog/bill-payment/' },
  { name: 'Real Estate Legal Guide', url: 'https://www.nobroker.in/blog/real-estate-legal-guide/' },
  { name: 'Real Estate Legal Queries', url: 'https://www.nobroker.in/forum/legal-queries/' },
  { name: 'e-AASTHI BBMP', url: 'https://www.nobroker.in/prophub/e-aasthi-bbmp-karnataka/' },
  { name: 'Due Diligence Service', url: 'https://www.nobroker.in/legal-services/due-diligence-lsdd' },
];

const rentLinks = [
  { name: 'Rental Agreement', url: 'https://www.nobroker.in/rental-agreement' },
  { name: 'Pay Tuition Fee', url: 'https://www.nobroker.in/pay-property-rent-online' },
  { name: 'Refer and Earn', url: 'https://www.nobroker.in/refer-and-earn' },
  { name: 'Packers and Movers', url: 'https://www.nobroker.in/packers-and-movers' },
  { name: 'Property Management in India', url: 'https://www.nobroker.in/prophub/property-management/property-management-in-india/' },
  { name: 'Home Services Questions', url: 'https://www.nobroker.in/forum/home-servicing-queries/' },
  { name: 'Rent Services Questions', url: 'https://www.nobroker.in/forum/rental-and-lease-queries/' },
  { name: 'Rent Calculator', url: 'https://www.nobroker.in/rent-calculator/' },
  { name: 'Property Rental Guide', url: 'https://www.nobroker.in/blog/rental-guide/' },
  { name: 'Landlord Guide', url: 'https://www.nobroker.in/blog/rental-guide/landlord/' },
  { name: 'Tenant Guide', url: 'https://www.nobroker.in/blog/rental-guide/tenant/' },
  { name: 'Packers and Movers Guide', url: 'https://www.nobroker.in/blog/packers-and-movers/' },
  { name: 'Packers and Movers Queries', url: 'https://www.nobroker.in/forum/packers-movers-queries/' },
  { name: 'Home Services', url: 'https://www.nobroker.in/home-services' },
  { name: 'Home Services Queries', url: 'https://www.nobroker.in/forum/home-servicing-queries/' },
  { name: 'Painting Services', url: 'https://www.nobroker.in/painting-services' },
  { name: 'Home Painting Guide', url: 'https://www.nobroker.in/blog/home-services/painting-tips/' },
  { name: 'Home Painting Queries', url: 'https://www.nobroker.in/forum/home-servicing-queries/painting/' },
  { name: 'Cleaning Services', url: 'https://www.nobroker.in/cleaning-services' },
  { name: 'Kitchen Cleaning Services', url: 'https://www.nobroker.in/kitchen-cleaning-services' },
  { name: 'Sofa Cleaning Services', url: 'https://www.nobroker.in/sofa-cleaning-services' },
  { name: 'Bathroom Cleaning Services', url: 'https://www.nobroker.in/bathroom-cleaning-services' },
  { name: 'Full House Cleaning Services', url: 'https://www.nobroker.in/home-cleaning-services' },
  { name: 'Home Cleaning Guide', url: 'https://www.nobroker.in/blog/home-services/cleaning-tips/' },
  { name: 'Home Cleaning Queries', url: 'https://www.nobroker.in/forum/home-servicing-queries/cleaning/' },
  { name: 'AC Services', url: 'https://www.nobroker.in/ac-repair-services' },
  { name: 'Carpentry Services', url: 'https://www.nobroker.in/carpentry-services' },
  { name: 'Carpentry Services Queries', url: 'https://www.nobroker.in/forum/home-servicing-queries/carpentry/' },
  { name: 'Electrician Services', url: 'https://www.nobroker.in/electrician-services' },
  { name: 'Electrician Services Queries', url: 'https://www.nobroker.in/forum/home-servicing-queries/electrician/' },
  { name: 'Plumbing Services', url: 'https://www.nobroker.in/plumbing-services' },
  { name: 'Plumbing Services Queries', url: 'https://www.nobroker.in/forum/home-servicing-queries/plumbing/' },
  { name: 'Lease Agreement', url: 'https://www.nobroker.in/lease-agreement/' },
  { name: 'Notary', url: 'https://www.nobroker.in/prophub/notary/' },
  { name: 'Notary Advocate', url: 'https://www.nobroker.in/prophub/notary/advocate/' },
  { name: 'Notary Affidavit', url: 'https://www.nobroker.in/prophub/notary/affidavit/' },
];

 const scrollRight = () => {
  reviewRef.current.scrollBy({
    left: 350,
    behavior: 'smooth'
  });
};

const scrollLeft = () => {
  reviewRef.current.scrollBy({
    left: -350,
    behavior: 'smooth'
  });
};
  return (
    <div>
    <div className='offer-main'>
       <div className="offers">
        <Chip
        label='Lowest Price'
        size="small"
        className="chip-packers"
        />
        <CardMedia 
        src="https://assets.nobroker.in/new-react-build/images/home_tiles/packers_movers.png"
        alt='packers'
        component='img'
        className="Packers-img"
        />
        <CardContent>
          <Typography >
            Packers & Movers
          </Typography>
        </CardContent>
       </div>
       <div className="offers">
        <Chip
        label='Lowest Price'
        size="small"
        className="chip-packers"
        />
        <CardMedia 
        src="https://assets.nobroker.in/new-react-build/images/home_tiles/pay_tuition_fee.png"
        alt='packers'
        component='img'
        className="Packers-img"
        />
        <CardContent>
          <Typography >
            Pay Tution Fee
          </Typography>
        </CardContent>
       </div>
       <div className="offers">
        
        <CardMedia 
        src="https://assets.nobroker.in/new-react-build/images/home_tiles/rental_agreement.png"
        alt='packers'
        component='img'
        className="rental-img"
        />
        <CardContent>
          <Typography >
           Rantal Agreement
          </Typography>
        </CardContent>
       </div>
       <div className="offers">
        <CardMedia 
        src="https://assets.nobroker.in/nb-new/public/Home/ClicknEarn.svg"
        alt='packers'
        component='img'
        className="camara-img"
        />
        <CardContent>
          <Typography >
            Click & Earn
          </Typography>
        </CardContent>
       </div>
       <div className="offers">
        <Chip
        label='New'
        size="small"
        className="chip-packers"
        />
        <CardMedia 
        src="https://assets.nobroker.in/new-react-build/images/home_tiles/painting_cleaning.png"
        alt='packers'
        component='img'
        className="Packers-img"
        />
        <CardContent>
          <Typography >
           Painting and Cleaning
          </Typography>
        </CardContent>
       </div>
       <div className="offers">
        
        <CardMedia 
        src="https://assets.nobroker.in/new-react-build/images/home_tiles/nobroker_for_nris.png"
        alt='packers'
        component='img'
        className="nobroker-img"
        />
        <CardContent>
          <Typography >
          NoBrokers For NRIs
          </Typography>
        </CardContent>
       </div>
        
    </div>
    <div className='why-use'>
            <hr /> <Typography variant='h4'>Why Use NoBroker</Typography> <hr />
        </div>
         <div className='main-rules'>
            <div className="rules">
       
        <CardMedia 
        src="https://assets.nobroker.in/new-react-build/images/home_cards/why_avoidbrokers.png"
        alt='packers'
        component='img'
        className="profile-img"
        />
        <CardContent>
          <Typography >
          Aviod Brokers
          </Typography>
          <Typography variant='body1'>
         We directly connect you to verified owners to save brokerage
          </Typography>
        </CardContent>
       </div>
       
           <div className="rules">
        
        <CardMedia 
        src="https://assets.nobroker.in/new-react-build/images/home_cards/why_freelisting.png"
        component='img'
        className="form-img"
        />
        <CardContent>
          <Typography >
         Free Listing
          </Typography>
          <Typography variant='body1'>
Easy listing process. Also using WhatsApp
          </Typography>
        </CardContent>
       </div>
 <div className="rules">
        
        <CardMedia 
        src="https://assets.nobroker.in/new-react-build/images/home_cards/why_shortlist.png"
        alt='packers'
        component='img'
        className="house-img"
        />
        <CardContent>
          <Typography >
          Shortlist without Visit
          </Typography>
          <Typography variant='body1'>
Extensive Information makes it easy
          </Typography>
        </CardContent>
       </div>
        <div className="rules">
        
        <CardMedia 
        src="https://assets.nobroker.in/new-react-build/images/home_cards/why_rentalagreement.png"
        alt='packers'
        component='img'
        className="paper-img"
        />
        <CardContent>
          <Typography >
         Rental Agreement
          </Typography>
          <Typography variant='body1'>
Assistance in creating Rental agreement & Paper work
          </Typography>
        </CardContent>
       </div>
       </div>
       <div className='hotal'>
        <Typography variant='h4'>NoBroker Business Assist Plan For Builders</Typography>
       <div className='main-hotal'>
        <div className='hotal-content'>
      <CardMedia 
      component='img'
      src='https://assets.nobroker.in/new-react-build/images/home_cards/builder_assist.png'
      alt='hotal'
      className='hotal-img'
      />
      </div>
      <div className='hotal-info'>
      <Typography className='hotal-text' >
        Get in touch with us to Sell or Rent Your Projects
      </Typography>
      <Button className='hotal-btn' variant='contained' color='error' >Enquire Now</Button>
      <Typography variant='body2' >For Builder Enquiries: +91 91080 50400</Typography>
    </div>
    </div>
    
       </div>
         <Typography  className='people' variant='h4'>We Make A Difference</Typography>
        <div className='population-info'>
            <div className='people-content'>
                     <Typography variant='h4' color='error' className='population' >
                          ₹130 cr+
                     </Typography>
                     <Typography variant='h6' className='people-text'>Brokerage saved monthly</Typography>
            </div>
            <div className='people-content'>
                     <Typography variant='h4' color='error' className='population' >
                          30 Lakh+
                     </Typography>
                     <Typography variant='h6' className='people-text'>Customers Connected Monthly</Typography>
            </div>
            <div className='people-content'>
                     <Typography variant='h4' color='error' className='population' >
                          2 Lakh+
                     </Typography>
                     <Typography variant='h6' className='people-text'>New Listings Monthly
</Typography>
            </div>
        </div>
        <div className='main-reviw'>
        <div className='review'>
           <Typography variant='h4'>
            Our Customers Loves us
           </Typography>
           <iframe 
            width="700"
    height="400"
    src="https://www.youtube-nocookie.com/embed/0ChlgxhXVws"
    title="Customer Reviews"
    allowFullScreen
    className='nobroker-video'
           />
           
        </div>
        <div className='whole-review'>
  
           <IconButton className='scroll-arrow left-arrow' onClick={scrollLeft} >
               <ChevronLeftIcon />
          </IconButton>
      
         <div className='review-slider' ref={reviewRef}>
        <div  className='all-review'>
         <div className='review-main'>
          <div className='review-card'>
            <CardMedia 
            component='img'
            src='https://assets.nobroker.in/images/testimonials/ff80818155da4ee20155dd9b3e161113_2016.08.18.11.41.41.jpg'
             alt='review' 
             className='chip-img'
            />
            <div className='review-rating'>
            <Typography className='review-name' >Shubham Raibhandar</Typography>
              <Rating 
              defaultValue={5}
              precision={0.5}
              readOnly
              className='rating'
              />
              </div>
                </div>
                
               <div className='review-content'>
           <Typography variant='body1'>Helps us to find good properties</Typography>
           <Typography variant='body2'>
            "The site really helps us to find good properties in the least amount of time without any headache of brokerage. I was so scared in Pune due to the issues of high deposit as well as brokerage. I was new and had no time. But then I found NoBroker. It is simply a ..."
           </Typography>
           </div>
        </div>

       </div>
        <div  className='all-review'>
         <div className='review-main'>
          <div className='review-card'>
            <CardMedia 
            component='img'
            src='https://assets.nobroker.in/images/testimonials/ff8081815185752901518659f9cc12da.jpg'
             alt='review' 
             className='chip-img'
            />
            <div className='review-rating'>
            <Typography className='review-name' >Lisa Das</Typography>
              <Rating 
              defaultValue={5}
              precision={0.5}
              readOnly
              className='rating'
              />
              </div>
                </div>
                
               <div className='review-content'>
           <Typography variant='body1'>It's a nice experience</Typography>
           <Typography variant='body2'>
            ""It was a nice experience with Nobroker. They helped me to find a new home to stay as it was difficult for me,as an individual,to find a home with friendly roommates.Thankfully Nobroker helped me to get one with all kind of facilities.""
           </Typography>
           </div>
        </div>

       </div>
        <div  className='all-review'>
         <div className='review-main'>
          <div className='review-card'>
            <CardMedia 
            component='img'
            src='https://assets.nobroker.in/images/testimonials/ff8081815373f3bb01538493929b5e5f_2016.08.18.11.26.15.jpg'
             alt='review' 
             className='chip-img'
            />
            <div className='review-rating'>
            <Typography className='review-name' >Kishore</Typography>
              <Rating 
              defaultValue={5}
              precision={0.5}
              readOnly
              className='rating'
              />
              </div>
                </div>
                
               <div className='review-content'>
           <Typography variant='body1'>Found Great Place to Stay via NoBroker</Typography>
           <Typography variant='body2'>
           "NoBroker provides a great place to stay with safe environment. if they show you something about property that is always same as it. No fake pictures."
           </Typography>
           </div>
        </div>

       </div>
        <div  className='all-review'>
         <div className='review-main'>
          <div className='review-card'>
            <CardMedia 
            component='img'
            src='https://assets.nobroker.in/images/testimonials/ff80818155da4ee20155dd9b3e161113_2016.08.18.11.41.41.jpg'
             alt='review' 
             className='chip-img'
            />
            <div className='review-rating'>
            <Typography className='review-name' >Shubham Raibhandar</Typography>
              <Rating 
              defaultValue={5}
              precision={0.5}
              readOnly
              className='rating'
              />
              </div>
                </div>
                
               <div className='review-content'>
           <Typography variant='body1'>Helps us to find good properties</Typography>
           <Typography variant='body2'>
            "The site really helps us to find good properties in the least amount of time without any headache of brokerage. I was so scared in Pune due to the issues of high deposit as well as brokerage. I was new and had no time. But then I found NoBroker. It is simply a ..."
           </Typography>
           </div>
        </div>

       </div>
        <div  className='all-review'>
         <div className='review-main'>
          <div className='review-card'>
            <CardMedia 
            component='img'
            src='https://assets.nobroker.in/images/testimonials/ff8081815185752901518659f9cc12da.jpg'
             alt='review' 
             className='chip-img'
            />
            <div className='review-rating'>
            <Typography className='review-name' >Lisa Das</Typography>
              <Rating 
              defaultValue={5}
              precision={0.5}
              readOnly
              className='rating'
              />
              </div>
                </div>
                
               <div className='review-content'>
           <Typography variant='body1'>It's a nice experience</Typography>
           <Typography variant='body2'>
            ""It was a nice experience with Nobroker. They helped me to find a new home to stay as it was difficult for me,as an individual,to find a home with friendly roommates.Thankfully Nobroker helped me to get one with all kind of facilities.""
           </Typography>
           </div>
        </div>

       </div>
        <div  className='all-review'>
         <div className='review-main'>
          <div className='review-card'>
            <CardMedia 
            component='img'
            src='https://assets.nobroker.in/images/testimonials/ff8081815373f3bb01538493929b5e5f_2016.08.18.11.26.15.jpg'
             alt='review' 
             className='chip-img'
            />
            <div className='review-rating'>
            <Typography className='review-name' >Kishore</Typography>
              <Rating 
              defaultValue={5}
              precision={0.5}
              readOnly
              className='rating'
              />
              </div>
                </div>
                
               <div className='review-content'>
           <Typography variant='body1'>Found Great Place to Stay via NoBroker</Typography>
           <Typography variant='body2'>
           "NoBroker provides a great place to stay with safe environment. if they show you something about property that is always same as it. No fake pictures."
           </Typography>
           </div>
        </div>

       </div>
      
       </div>
        
         <IconButton className='scroll-arrow right-arrow' onClick={scrollRight} >
               <ChevronRightIcon />
          </IconButton>
      
       </div>
       </div>
       <div className='phone-ad'>
        <div className='phone-image'>
        <CardMedia 
        component='img'
        src="https://assets.nobroker.in/nb-new/public/Home/homeAppPromotion.png"
        alt='phone'
        className='phone-img'
        />
        </div>
        <div className='phone-content'>
      <Typography className='phone-text' variant='h4' color='error'>
 Find A New Home On The Go
      </Typography>
      <Typography >
        Download our app
      </Typography>
      <Typography   className='phone-info' variant='body2'>
        Where convenience is at your fingertip
      </Typography>
       <div className='playstore'>
          <CardMedia 
          component='img'
          src='https://assets.nobroker.in/new-react-build/images/home_app/google_play.png'
          alt='play'
          className='playstore-img'
          />
          <CardMedia 
          component='img'
          src='https://assets.nobroker.in/new-react-build/images/home_app/app_store.svg'
          alt='app'
          className='appstore-img'
          />

        </div>
        </div>
       
       </div>
       <TableInfo />

       <div>
        <hr />
        <Typography variant='h5'>
        NoBroker services
        </Typography>
       <Box className='btn-footer'>
        <Box>
          <Typography>
            Buy
          </Typography>
        {buyLinks.map((item) => (
          <Button 
          component='a'
          rel='noopener noreferrer'
          href={item.url}
          target='_blank'
          key={item.name}
          variant='contained'
          className='footer-link'
          >
            {item.name}
          </Button>
        ))}
        </Box>
        <Box>
          <Typography>
            Rent
          </Typography>
             {rentLinks.map((item) => (
             <Button  
             variant='contained'
             key={item.name}
             href={item.url}
             target='_blank'
             rel='noopener noreferrer'
             component='a'
             className='footer-link'
             >
              {item.name}

             </Button>
             ))}
        </Box>
        
       </Box>

       </div>
       <div className='property'>
        <div className='left-side' >
          <Typography>
            Find Property
          </Typography>
          <Typography variant='body2'>
Select from thousands of options, without brokerage.
          </Typography>
          <Button variant='contained' className='propertys-btn'>
            Find Now
          </Button>
        </div>
        <hr />
        <div>
          <div className='right-side' >
          <Typography>
            List Your Property
          </Typography>
          <Typography variant='body2'>
For Free. Without any brokerage.
          </Typography>
          <Button variant='contained' className='propertys-btn'>
            Free posting
          </Button>
        </div>
        </div>
       </div>
       </div>
  )
}

export default Offer