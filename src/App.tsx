
import { BrowserRouter} from "react-router";
import Menu from "./features/home/components/Menu";
import AppRoutes from "./AppRoutes";
import { useEffect, useState } from "react";
import type Claim from "./features/security/models/Claim.model";
import AuthenticationContext from "./features/security/utils/AuthenticationContext";
import { getClaims } from "./features/security/utils/HandleJWT";

function App() {
  const [claims, setClaims] = useState<Claim[]>([]);

  useEffect(() => {
    setClaims(getClaims());
  }, [])

  function updateClaims(claims: Claim[]){
    setClaims(claims);
  }

  return (
    <>
      <BrowserRouter>
      <AuthenticationContext.Provider value={{claims, update: updateClaims}}>
        <Menu />
        <div className="container mb-2">
          <AppRoutes/>
        </div>
      </AuthenticationContext.Provider>
        
      </BrowserRouter>
    </>
  )
}


export default App
