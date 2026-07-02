export const withAuth =   (Component) => {
    const isAuthenticated = true;

    return function(props) {
          const email = "my@example.com"
         if(isAuthenticated){
            return <Component {...props} email={email} />
         }else {
            return <p>Please log in...</p>
         }
    }
}


