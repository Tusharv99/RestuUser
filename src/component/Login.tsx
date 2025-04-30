import { useState } from "react";
import { 
  Card, 
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Button } from "../components/ui/button";
import { Checkbox } from "../components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { LuEye ,LuEyeOff  } from "react-icons/lu";
import { CiCircleCheck } from "react-icons/ci";
import { FaGoogle ,FaFacebookF  } from "react-icons/fa";
import login from "../assets/login.png"


export type UserType = "admin" | "customer";

interface LoginProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const Login: React.FC<LoginProps> = ({ darkMode }) => {
  const [userType ] = useState<UserType>("customer");

  // Login form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  // Sign up form state
  const [name, setName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Login attempt:", { email, password, userType, rememberMe });
    // Add authentication logic here
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (signupPassword !== confirmPassword) {
      alert("Passwords don't match!");
      return;
    }
    
    console.log("Account creation:", { 
      name, 
      email: signupEmail, 
      phone, 
      password: signupPassword, 
      userType 
    });
    // Add account creation logic here
  };

  return (
      <div className={`${darkMode && "dark"}`}>
    <div className="container bg-[var(--bg-light)] dark:bg-[var(--bg-dark)] mx-auto h-screen px-50 max-w-full">
      

   
      <div className="flex flex-col h-screen md:flex-row gap-8 items-center">
        {/* Left side */}
        <div className="w-full md:w-1/2 h-fit flex justify-center rounded-3xl p-8">
            <img 
              src={login} 
              alt="Food service illustration" 
              className="w-full h-auto"
            />
        </div>

        {/* Right side */}
        <div className="w-full md:w-1/2">
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="login" className="text-[var(--text-light)] dark:text-[var(--text-dark)]">Login</TabsTrigger>
              <TabsTrigger value="signup" className="text-[var(--text-light)] dark:text-[var(--text-dark)]">Create Account</TabsTrigger>
            </TabsList>

            {/* Login Tab Content */}
            <TabsContent value="login">
              <Card>
                <CardHeader>
                  <CardTitle className="text-3xl font-bold">Welcome Back :)</CardTitle>
                  <CardDescription className="text-base text-gray-500 text-[var(--darkgray)]">
                    To keep connected with us please login 
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  <form onSubmit={handleLogin} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <div className="relative">
                        <Input
                          id="email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Enter your email"
                          className="pr-10"
                          required
                        />
                        {email && (
                          <CiCircleCheck className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-green-500" />
                        )}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <div className="relative">
                        <Input
                          id="password"
                          type={showPassword ? "text" : "password"}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Enter your password"
                          className="pr-10"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[var(--label)]"
                        >
                          {showPassword ? (
                            < LuEye className="h-5 w-5" />
                          ) : (
                            < LuEyeOff className="h-5 w-5" />
                             
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="remember" 
                          checked={rememberMe}
                          onCheckedChange={() => setRememberMe(!rememberMe)}
                        />
                        <Label 
                          htmlFor="remember" 
                          className="text-sm font-normal cursor-pointer"
                        >
                          Remember Me
                        </Label>
                      </div>
                      <Button 
                        variant="link" 
                        className="px-0 text-sm font-normal text-gray-500"
                      >
                        Forget Password?
                      </Button>
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full bg-blue-500 hover:bg-blue-600"
                    >
                      Login Now
                    </Button>
                  </form>
                </CardContent>

                <CardFooter className="flex flex-col gap-4">
                  <p className="text-sm text-gray-500">Or you can join with</p>
                  <div className="flex justify-center gap-4">
                    <Button 
                      variant="outline" 
                      size="icon" 
                      className="rounded-full bg-blue-600 text-white hover:bg-blue-700 border-none"
                    >
                      <FaFacebookF className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="outline" 
                      size="icon" 
                      className="rounded-full bg-blue-400 text-white hover:bg-blue-500 border-none"
                    >
                      <FaGoogle className="h-4 w-4" />
                    </Button>
                  </div>
                </CardFooter>
              </Card>
            </TabsContent>

            {/* Sign Up Tab Content */}
            <TabsContent value="signup">
              <Card>
                <CardHeader>
                  <CardTitle className="text-3xl font-bold">Create an Account</CardTitle>
                  <CardDescription className="text-base text-gray-500">
                    Please fill in the details below to create your {userType} account
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  <form onSubmit={handleSignup} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your full name"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="signup-email">Email Address</Label>
                      <Input
                        id="signup-email"
                        type="email"
                        value={signupEmail}
                        onChange={(e) => setSignupEmail(e.target.value)}
                        placeholder="Enter your email"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Enter your phone number"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="signup-password">Password</Label>
                      <div className="relative">
                        <Input
                          id="signup-password"
                          type={showSignupPassword ? "text" : "password"}
                          value={signupPassword}
                          onChange={(e) => setSignupPassword(e.target.value)}
                          placeholder="Create a password"
                          className="pr-10"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowSignupPassword(!showSignupPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[var(--label)]"
                        >
                          {showSignupPassword ? (
                            <LuEyeOff className="h-5 w-5" />
                          ) : (
                            <LuEye className="h-5 w-5" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirm-password">Confirm Password</Label>
                      <div className="relative">
                        <Input
                          id="confirm-password"
                          type={showConfirmPassword ? "text" : "password"}
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="Confirm your password"
                          className="pr-10"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[var(--label)]"
                        >
                          {showConfirmPassword ? (
                            <LuEye className="h-5 w-5" />
                          ) : (
                            <LuEyeOff className="h-5 w-5" />
                          )}
                        </button>
                      </div>
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full mt-2 bg-green-500 hover:bg-green-600"
                    >
                      Create Account
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
    </div>
  );
}

export default Login;