import { Provider } from "react-redux";
import AppLayout from "./components/AppLayout";
import ItemDetails from "./components/main/ItemDetails";
import Main from "./components/main/Main";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import appStore from "./components/utils/appStore";
import Payment from "./components/cart/payment";

const App = () => {
  return (
    <>
      <Provider store={appStore}>
        <BrowserRouter>
          <Routes>
            <Route element={<AppLayout />}>
              <Route index element={<Main />} />
              <Route path="/products/:id" element={<ItemDetails />} />
              <Route path="/payment" element={<Payment />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </Provider>
    </>
  );
};

export default App;
