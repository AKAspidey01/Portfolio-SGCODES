import * as yup from 'yup';



export const aboutContactValidaion = yup.object().shape({
    fullName: yup.string().required('Please Enter Your Name'),
    phoneNumber: yup.number().required('Please Enter Your Mobile Number').min(10 , "Minimum 10 Numbers"),
    email: yup.string().email("Please enter valid Email").required('Email Address is Required')
})