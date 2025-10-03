import { createContext, useEffect, useState } from "react"

export const Context = createContext();





export const WrapperProvider = ({ children }) => {


      const [userData, setUserData] = useState([]);
      const [loginUser, setLoginUser] = useState("");
      const [selectSizes, setSelectedSizes] = useState({});
      const [selectColor,setSelectColor]=useState({});

      //dummy product data
      const [productData, setProductData] = useState([]);
      const [UserAddToCart, setUserAddToCart] =useState([]);
      const [productDetailsData,setProductDetailsData]=useState({});
      const [modalOpen,setModalOpen]=useState(false);

      const [userProfileState, setUserProfileState] = useState({
            profile: true,
            address: false,
            paymentOptions: false,
            Orders: false,
            Wishlist: false,
      });





      useEffect(() => {
            setUserData(JSON.parse(localStorage.getItem('users')) || []);
            setLoginUser(JSON.parse(localStorage.getItem('loginUser')));
            setProductData(JSON.parse(localStorage.getItem('productData')) || []);
          }, []);

      return (
            <Context.Provider value={{
                  userData, setUserData,
                  loginUser, setLoginUser,
                  userProfileState, setUserProfileState,
                  selectSizes, setSelectedSizes,
                  selectColor,setSelectColor,
                  productData, setProductData,
                  UserAddToCart, setUserAddToCart,
                  productDetailsData,setProductDetailsData,
                  modalOpen,setModalOpen
            }}>
                  {children}
            </Context.Provider>
      );
}