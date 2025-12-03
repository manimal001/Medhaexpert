import * as React from 'react';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import tax_consultings from '../assets/tax_consultings.jpg'
import taxplanning from '../assets/taxplanning.jpg'
import List from '@mui/material/List';

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 6 }}>{children}</Box>}
    </div>
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

export default function BasicTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
          <Tab label="Tax Consulting" {...a11yProps(0)} />
          <Tab label="Tax Planning" {...a11yProps(1)} />
          <Tab label="Accounting Services" {...a11yProps(2)} />
          <Tab label="Advisory" {...a11yProps(3)} />
          <Tab label="Book Keeping Services" {...a11yProps(4)} />
          <Tab label="Company Registrar" {...a11yProps(5)} />
        </Tabs>
      </Box>
      <CustomTabPanel value={value} index={0}> 
        <div className='flex flex-col items-center justify-between mx-auto gap-14 md-w-11/12 md:flex-row'>
          <div className='md:w-2/5'>
              <img src={tax_consultings} alt="" className='w-auto h-auto' />
          </div> 
          <div className='mx-auto md:w-3/5'>
            <h2 className='mb-2 text-3xl font-semibold text-neutralDGray md:w-5/5'>Tax Consulting</h2>
            <p className='mb-5 font-medium text-justify md:w-4/5 text-neutralGrey'>Tax laws are complex and tax planning is contentious.We help companies to identify and reduce tax risks.
            Understand and meet their compliance obligations,implement tax strategies that complement your business
            and operational objectives,resolve disagreements with tax authorities when they arise and manage tax accounting and 
            reporting issues and design of best in class tax functions.</p>
          </div>  
        </div>
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
       <div className='flex flex-col items-center justify-between mx-auto gap-14 md-w-11/12 md:flex-row'>
          <div className='md:w-2/5'>
              <img src={taxplanning} alt="" className='w-auto h-auto' />
          </div> 
          <div className='mx-auto md:w-3/5'>
            <h2 className='mb-2 text-3xl font-semibold text-neutralDGray md:w-5/5'>Tax Planning</h2>
            <p className='mb-5 font-medium text-justify md:w-4/5 text-neutralGrey'>
              <List>1. Tax Filling</List>
              <List>2. Tax Reporting and Strategy</List>
              <List>3. Tax Controversy and dispute resolution</List>
              <List>4. Tax Policy and Administration</List>
              <List>5. Transfer Pricing</List>
              <List>6. Tax Code of Conduct</List>
            </p>
          </div>  
        </div>
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        Item Three
      </CustomTabPanel>
    </Box>
  );
}
