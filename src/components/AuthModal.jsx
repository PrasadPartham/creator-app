
import { useState } from "react";
import { X, ArrowLeft, Eye, EyeOff, Smartphone, Mail } from "lucide-react";

function AuthModal({ isOpen, onClose, onComplete }) {
    const [step, setStep] = useState("email");
    const [loginType, setLoginType] = useState("email");

    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [otp, setOtp] = useState("");

    // Profile picture upload
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [username, setUsername] = useState("");

    const [profileImage, setProfileImage] = useState("");
    const [selectedImage, setSelectedImage] = useState("");

    const [cropOpen, setCropOpen] = useState(false);
    const [zoom, setZoom] = useState(1);

    const [profileError, setProfileError] = useState("");
    const [usernameStatus, setUsernameStatus] = useState("");


    if (!isOpen) return null;

    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const resetMessages = () => {
        setError("");
        setSuccess("");
    };

    const handleEmailContinue = () => {
        resetMessages();

        if (!validEmail.test(email)) {
            setError("Please enter a valid email address.");
            return;
        }

        // Demo flow: Continue to the existing account screen.
        setStep("login");
    };

    const handleLogin = () => {
        resetMessages();

        if (!password) {
            setError("Please enter your password.");
            return;
        }

        const demoEmail = "anyaa@example.com";
        const demoPassword = "Creator@123";

        if (
            email.trim().toLowerCase() === demoEmail &&
            password === demoPassword
        ) {
            sessionStorage.setItem("isLoggedIn", "true");
            sessionStorage.setItem("userEmail", demoEmail);

            onComplete();
            return;
        }

        setError("Invalid email or password. Please try again.");
    };

    const handleCreateAccount = () => {
        resetMessages();

        const strongPassword =
            password.length >= 8 &&
            /[A-Z]/.test(password) &&
            /[a-z]/.test(password) &&
            /[0-9]/.test(password) &&
            /[^A-Za-z0-9]/.test(password);

        if (!strongPassword) {
            setError(
                "Password must contain at least 8 characters, uppercase, lowercase, number and symbol."
            );
            return;
        }

        setStep("profile");
        setPassword("");
    };


    // PHONE LOGIN
    const handlePhoneContinue = () => {
        resetMessages();

        const digits = phone.replace(/\D/g, "");

        if (digits.length < 10) {
            setError("Please enter a valid mobile number.");
            return;
        }

        setOtp("");
        setStep("otp");
    };

    // PROFILE IMAGE UPLOAD
    const handleImageUpload = (e) => {
        const file = e.target.files?.[0];

        if (!file) return;

        setProfileError("");
        setUsernameStatus("");

        if (!file.type.startsWith("image/")) {
            setProfileError("Please upload a valid image file.");
            e.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setProfileError("Image is too large. Please use an image under 5MB.");
            e.target.value = "";
            return;
        }

        const imageUrl = URL.createObjectURL(file);

        setSelectedImage(imageUrl);
        setZoom(1);
        setCropOpen(true);
    };

    // SAVE PROFILE PHOTO
    const handleSavePhoto = () => {
        setProfileImage(selectedImage);
        setCropOpen(false);
        setProfileError("");
    };

    // USERNAME VALIDATION
    const handleUsernameChange = (value) => {
        const cleaned = value.toLowerCase().replace(/[^a-z0-9_]/g, "");

        setUsername(cleaned);
        setProfileError("");

        if (!cleaned) {
            setUsernameStatus("");
            return;
        }

        if (cleaned.length < 3) {
            setUsernameStatus("Username must contain at least 3 characters.");
            return;
        }

        const takenNames = ["admin", "creator", "test", "aanya"];

        if (takenNames.includes(cleaned)) {
            setUsernameStatus("This username is already taken.");
        } else {
            setUsernameStatus("Username is available.");
        }
    };

    // PROFILE CONTINUE
    const handleProfileContinue = () => {
        setProfileError("");

        if (!profileImage) {
            setProfileError("Please upload a profile picture.");
            return;
        }

        if (!firstName.trim() || !lastName.trim()) {
            setProfileError("Please enter your first and last name.");
            return;
        }

        if (username.length < 3) {
            setProfileError("Please enter a valid username.");
            return;
        }

        const takenNames = ["admin", "creator", "test", "aanya"];

        if (takenNames.includes(username)) {
            setProfileError("This username is already taken.");
            return;
        }

        setStep("customize");
    };

    // OTP VERIFICATION
    const handleVerifyOTP = () => {
        resetMessages();

        if (otp.length !== 6) {
            setError("Please enter the 6-digit verification code.");
            return;
        }

        // Frontend demo only
        setStep("profile");
        resetMessages();
    };

    // PASSWORD RESET
    const handleResetPassword = () => {
        resetMessages();

        if (!validEmail.test(email)) {
            setError("Please enter a valid email address.");
            return;
        }

        setStep("inbox");
    };

    const goBack = () => {
        resetMessages();
        setPassword("");
        setShowPassword(false);
        setStep("email");
    };

    const editEmail = () => {
        resetMessages();
        setPassword("");
        setStep("email");
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-[5px] px-4 py-6"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
        >
            <div className="relative w-full max-w-[420px] rounded-xl border border-gray-200 bg-white px-7 py-8 shadow-xl sm:px-10">

                {/* Close */}
                <button
                    onClick={onClose}
                    className="absolute right-4 top-4 text-gray-400 hover:text-black"
                >
                    <X size={18} />
                </button>

                {/* EMAIL SCREEN */}
                {step === "email" && (
                    <>
                        <div className="flex justify-center mb-5">
                            <div className="h-12 w-12 rounded-full bg-gray-100 flex items-center justify-center">
                                <span className="text-lg font-bold text-gray-500">C</span>
                            </div>
                        </div>

                        <h2 className="text-center text-[17px] font-semibold">
                            Welcome to Creators.app
                        </h2>

                        <p className="mt-1 text-center text-xs text-gray-500">
                            Please sign in or sign up below.
                        </p>

                        <div className="mt-7 flex items-center justify-between">
                            <label className="text-xs font-medium">
                                {loginType === "email" ? "Email" : "Mobile number"}
                            </label>

                            <button
                                onClick={() => {
                                    setLoginType(loginType === "email" ? "phone" : "email");
                                    resetMessages();
                                }}
                                className="flex items-center gap-1.5 text-[11px] text-gray-600"
                            >
                                {loginType === "email" ? (
                                    <Smartphone size={12} />
                                ) : (
                                    <Mail size={12} />
                                )}
                                {loginType === "email"
                                    ? "Use Mobile Number"
                                    : "Use Email"}
                            </button>
                        </div>

                        {loginType === "email" ? (
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    resetMessages();
                                }}
                                onKeyDown={(e) =>
                                    e.key === "Enter" && handleEmailContinue()
                                }
                                placeholder="you@email.com"
                                className="mt-2 h-11 w-full rounded-md border border-gray-200 px-3 text-xs outline-none focus:border-black"
                            />
                        ) : (
                            <input
                                type="tel"
                                value={phone}
                                onChange={(e) => {
                                    setPhone(e.target.value);
                                    resetMessages();
                                }}
                                placeholder="+91 98765 43210"
                                className="mt-2 h-11 w-full rounded-md border border-gray-200 px-3 text-xs outline-none focus:border-black"
                            />
                        )}

                        {error && (
                            <p className="mt-2 text-[11px] text-red-500">{error}</p>
                        )}

                        <button
                            onClick={
                                loginType === "email"
                                    ? handleEmailContinue
                                    : handlePhoneContinue
                            }
                            className="mt-4 h-11 w-full rounded-md bg-[#171717] text-xs font-medium text-white hover:bg-gray-700"
                        >
                            {loginType === "email"
                                ? "Continue with Email"
                                : "Send Code"}
                        </button>

                        <div className="my-5 flex items-center gap-3">
                            <div className="h-px flex-1 bg-gray-200" />
                            <span className="text-[10px] text-gray-400">OR</span>
                            <div className="h-px flex-1 bg-gray-200" />
                        </div>

                        <button
                            onClick={() => setError("Google sign-in is not connected yet.")}
                            className="flex h-10 w-full items-center justify-center gap-2 rounded-md border border-gray-200 text-xs hover:bg-gray-50"
                        >
                            <span className="font-bold text-[#4285F4]">G</span>
                            Sign in with Google
                        </button>

                        <button
                            onClick={() => setError("Apple sign-in is not connected yet.")}
                            className="mt-2 flex h-10 w-full items-center justify-center gap-2 rounded-md border border-gray-200 text-xs hover:bg-gray-50"
                        >
                            <span>●</span>
                            Sign in with Apple
                        </button>
                    </>
                )}

                {/* EXISTING ACCOUNT SCREEN */}
                {step === "login" && (
                    <>
                        <button
                            onClick={goBack}
                            className="mb-5 text-gray-500 hover:text-black"
                        >
                            <ArrowLeft size={17} />
                        </button>

                        <div className="flex items-center justify-between rounded-md bg-[#f1f1ee] px-3 py-3">
                            <span className="text-xs">{email}</span>
                            <button
                                onClick={editEmail}
                                className="text-xs font-medium hover:underline"
                            >
                                Edit
                            </button>
                        </div>

                        <h3 className="mt-6 text-sm font-semibold">
                            Enter your password
                        </h3>

                        <p className="mt-1 text-[11px] text-gray-500">
                            Welcome back! Enter your password to continue.
                        </p>

                        <div className="relative mt-4">
                            <input
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(e) => {
                                    setPassword(e.target.value);
                                    resetMessages();
                                }}
                                onKeyDown={(e) =>
                                    e.key === "Enter" && handleLogin()
                                }
                                placeholder="Enter your password"
                                className="h-11 w-full rounded-md border border-gray-200 px-3 pr-10 text-xs outline-none focus:border-black"
                            />

                            <button
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                                aria-label="Toggle password visibility"
                            >
                                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                        </div>

                        <div className="mt-2 flex justify-end">
                            <button
                                onClick={() => {
                                    resetMessages();
                                    setStep("forgot");
                                }}
                                className="text-[11px] font-medium hover:underline"
                            >
                                Forgot password?
                            </button>
                        </div>

                        {error && (
                            <p className="mt-2 text-[11px] text-red-500">{error}</p>
                        )}

                        <button
                            onClick={handleLogin}
                            className="mt-4 h-11 w-full rounded-md bg-[#171717] text-xs font-medium text-white hover:bg-gray-700"
                        >
                            Log In
                        </button>

                        <p className="mt-5 text-center text-xs text-gray-500">
                            New to Creators.app?{" "}
                            <button
                                onClick={() => {
                                    resetMessages();
                                    setPassword("");
                                    setStep("create");
                                }}
                                className="font-semibold text-black underline"
                            >
                                Create account
                            </button>
                        </p>
                    </>
                )}

                {/* NEW ACCOUNT SCREEN */}
                {step === "create" && (
                    <>
                        <button
                            onClick={goBack}
                            className="mb-5 text-gray-500 hover:text-black"
                        >
                            <ArrowLeft size={17} />
                        </button>

                        <div className="flex items-center justify-between rounded-md bg-[#f1f1ee] px-3 py-3">
                            <span className="text-xs">{email}</span>
                            <button
                                onClick={editEmail}
                                className="text-xs font-medium hover:underline"
                            >
                                Edit
                            </button>
                        </div>

                        <h3 className="mt-6 text-sm font-semibold">
                            Create a password
                        </h3>

                        <p className="mt-1 text-[11px] text-gray-500">
                            You're creating a new Creators.app account.
                        </p>

                        <div className="relative mt-4">
                            <input
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(e) => {
                                    setPassword(e.target.value);
                                    resetMessages();
                                }}
                                placeholder="Create a password"
                                className="h-11 w-full rounded-md border border-gray-200 px-3 pr-10 text-xs outline-none focus:border-black"
                            />

                            <button
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                                aria-label="Toggle password visibility"
                            >
                                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                        </div>

                        <p className="mt-2 text-[10px] text-gray-500">
                            Use 8+ characters with uppercase, lowercase, number and symbol.
                        </p>

                        {error && (
                            <p className="mt-2 text-[11px] text-red-500">{error}</p>
                        )}

                        {success && (
                            <p className="mt-2 text-[11px] text-green-600">{success}</p>
                        )}

                        <button
                            onClick={handleCreateAccount}
                            className="mt-4 h-11 w-full rounded-md bg-[#171717] text-xs font-medium text-white hover:bg-gray-700"
                        >
                            Create Account
                        </button>
                    </>
                )}

                {/* FORGOT PASSWORD PLACEHOLDER */}
                {step === "forgot" && (
                    <>
                        <button
                            onClick={() => {
                                resetMessages();
                                setStep("login");
                            }}
                            className="mb-5 text-gray-500 hover:text-black"
                        >
                            <ArrowLeft size={17} />
                        </button>

                        <div className="flex items-center justify-between rounded-md bg-[#f1f1ee] px-3 py-3">
                            <span className="text-xs">{email}</span>

                            <button
                                onClick={editEmail}
                                className="text-xs font-medium hover:underline"
                            >
                                Edit
                            </button>
                        </div>

                        <h3 className="mt-6 text-sm font-semibold">
                            Reset your password
                        </h3>

                        <p className="mt-2 text-xs text-gray-500">
                            We'll send a reset link to the email above.
                        </p>

                        {error && (
                            <p className="mt-2 text-xs text-red-500">{error}</p>
                        )}

                        <button
                            onClick={handleResetPassword}
                            className="mt-5 h-11 w-full rounded-md bg-[#171717] text-xs text-white hover:bg-gray-700"
                        >
                            Send Reset Link
                        </button>
                    </>
                )}

                {/* Check Your Inbox */}
                {step === "inbox" && (
                    <>
                        <button
                            onClick={() => {
                                resetMessages();
                                setStep("forgot");
                            }}
                            className="mb-5 text-gray-500 hover:text-black"
                        >
                            <ArrowLeft size={17} />
                        </button>

                        <h3 className="text-sm font-semibold">
                            Check your inbox
                        </h3>

                        <p className="mt-2 text-xs leading-5 text-green-500">
                            We've sent a password reset link to:
                        </p>

                        <p className="mt-2 text-xs font-semibold text-gray-800">
                            {email}
                        </p>

                        <button
                            onClick={() => {
                                resetMessages();
                                setStep("login");
                            }}
                            className="mt-6 h-11 w-full rounded-md bg-[#171717] text-xs text-white hover:bg-gray-700"
                        >
                            Back to Log In
                        </button>

                        <p className="mt-4 text-center text-[11px] text-gray-500">
                            Didn't receive an email? Check your spam folder.
                        </p>
                    </>
                )}

                {/* OTP Verification */}
                {step === "otp" && (
                    <>
                        <button
                            onClick={() => {
                                resetMessages();
                                setStep("email");
                            }}
                            className="mb-5 text-gray-500 hover:text-black"
                        >
                            <ArrowLeft size={17} />
                        </button>

                        <h3 className="text-sm font-semibold">
                            Enter verification code
                        </h3>

                        <p className="mt-2 text-xs text-gray-500">
                            We sent a 6-digit code to {phone}.
                        </p>

                        {/* OTP Input */}
                        <div className="mt-6 flex justify-between gap-2">
                            {Array.from({ length: 6 }).map((_, index) => (
                                <input
                                    key={index}
                                    type="text"
                                    inputMode="numeric"
                                    maxLength={1}
                                    value={otp[index] || ""}
                                    onChange={(e) => {
                                        const digit = e.target.value.replace(/\D/g, "");
                                        const updated = otp.split("");

                                        updated[index] = digit;
                                        setOtp(updated.join("").slice(0, 6));
                                        resetMessages();

                                        if (digit && index < 5) {
                                            e.target.nextElementSibling?.focus();
                                        }
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === "Backspace" && !otp[index]) {
                                            e.target.previousElementSibling?.focus();
                                        }
                                    }}
                                    className="h-12 min-w-0 flex-1 rounded-md border border-gray-200 text-center text-lg outline-none focus:border-black"
                                />
                            ))}
                        </div>

                        <div className="mt-4 text-center">
                            <button
                                onClick={() => {
                                    setOtp("");
                                    resetMessages();
                                    setError("Demo mode: OTP resend is not connected yet.");
                                }}
                                className="text-[11px] text-gray-500 hover:text-black"
                            >
                                Didn't get a code? Resend code
                            </button>
                        </div>

                        {error && (
                            <p className="mt-2 text-center text-[11px] text-red-500">
                                {error}
                            </p>
                        )}

                        {success && (
                            <p className="mt-2 text-center text-[11px] text-green-600">
                                {success}
                            </p>
                        )}

                        <button
                            onClick={handleVerifyOTP}
                            className="mt-5 h-11 w-full rounded-md bg-[#171717] text-xs font-medium text-white hover:bg-gray-700"
                        >
                            Verify
                        </button>
                    </>
                )}

                {/* the Profile Completion screen */}
                {step === "profile" && (
                    <div className="py-2">

                        {/* Heading */}
                        <h2 className="text-center text-[21px] font-semibold text-gray-900">
                            Complete your profile
                        </h2>

                        <p className="mt-2 text-center text-[11px] text-gray-500">
                            This is how fans will see you.
                        </p>

                        {/* Profile Picture */}
                        <div className="mt-6 flex justify-center">
                            <label className="relative flex h-[76px] w-[76px] cursor-pointer items-center justify-center rounded-full bg-gray-100 border border-gray-200 overflow-hidden">

                                {profileImage ? (
                                    <img
                                        src={profileImage}
                                        alt="Profile"
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <span className="text-3xl text-gray-400">♙</span>
                                )}

                                <span className="absolute bottom-0 right-0 flex h-6 w-6 items-center justify-center rounded-full bg-[#171717] text-white text-sm border-2 border-white">
                                    +
                                </span>

                                <input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={handleImageUpload}
                                />
                            </label>
                        </div>

                        {/* Image Upload Error */}
                        {profileError && (
                            <p className="mt-2 text-center text-[11px] text-red-500">
                                {profileError}
                            </p>
                        )}

                        {/* Name Fields */}
                        <div className="mt-6 grid grid-cols-2 gap-3">

                            <div>
                                <label className="mb-2 block text-[11px] text-gray-600">
                                    First Name
                                </label>

                                <input
                                    value={firstName}
                                    onChange={(e) => setFirstName(e.target.value)}
                                    placeholder="First name"
                                    className="h-10 w-full rounded-md border border-gray-200 px-3 text-xs outline-none focus:border-black"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-[11px] text-gray-600">
                                    Last Name
                                </label>

                                <input
                                    value={lastName}
                                    onChange={(e) => setLastName(e.target.value)}
                                    placeholder="Last name"
                                    className="h-10 w-full rounded-md border border-gray-200 px-3 text-xs outline-none focus:border-black"
                                />
                            </div>

                        </div>

                        {/* Username */}
                        <div className="mt-4">

                            <label className="mb-2 block text-[11px] text-gray-600">
                                Username
                            </label>

                            <input
                                value={username}
                                onChange={(e) => handleUsernameChange(e.target.value)}
                                placeholder="Choose a username"
                                className={`h-10 w-full rounded-md border px-3 text-xs outline-none focus:border-black ${usernameStatus.includes("taken") ||
                                        usernameStatus.includes("at least")
                                        ? "border-red-400"
                                        : "border-gray-200"
                                    }`}
                            />

                            <p className="mt-2 text-[10px] text-gray-400">
                                creators.app/{username || "username"}
                            </p>

                            {usernameStatus && (
                                <p className={`mt-2 text-[11px] ${usernameStatus.includes("available")
                                        ? "text-green-600"
                                        : "text-red-500"
                                    }`}>
                                    {usernameStatus}
                                </p>
                            )}

                        </div>

                        {/* Continue */}
                        <button
                            onClick={handleProfileContinue}
                            className="mt-5 h-11 w-full rounded-md bg-[#171717] text-xs font-medium text-white hover:bg-gray-700"
                        >
                            Continue
                        </button>

                    </div>
                )}

                {/* a temporary Website Customization screen */}
                {step === "customize" && (
                    <div className="py-5 text-center">

                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-50 text-2xl text-green-600">
                            ✓
                        </div>

                        <h2 className="mt-5 text-xl font-semibold">
                            Profile completed!
                        </h2>

                        <p className="mt-2 text-xs text-gray-500">
                            Welcome, {firstName} {lastName}.
                        </p>

                        <p className="mt-2 text-xs text-gray-500">
                            Your username is creators.app/{username}
                        </p>

                        <button
                            onClick={onComplete}
                            className="mt-6 h-11 w-full rounded-md bg-[#171717] text-xs text-white"
                        >
                            Continue
                        </button>

                    </div>
                )}


            </div>
            {/* the Photo Cropping popup */}
            {cropOpen && (
                <div className="absolute inset-0 z-50 flex items-center justify-center rounded-xl bg-black/30 p-4">

                    <div className="w-full max-w-[340px] rounded-xl bg-white p-5 shadow-2xl">

                        <h3 className="text-center text-base font-semibold">
                            Crop your photo
                        </h3>

                        <p className="mt-2 text-center text-[10px] text-gray-500">
                            Adjust your photo before saving.
                        </p>

                        {/* Image Preview */}
                        <div className="relative mx-auto mt-5 h-[230px] w-full overflow-hidden rounded-lg bg-gray-100">

                            {selectedImage && (
                                <img
                                    src={selectedImage}
                                    alt="Crop preview"
                                    style={{ transform: `scale(${zoom})` }}
                                    className="h-full w-full object-cover transition-transform"
                                />
                            )}

                            {/* Circular crop guide */}
                            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                                <div className="h-40 w-40 rounded-full border-2 border-white shadow-[0_0_0_999px_rgba(0,0,0,0.25)]" />
                            </div>

                        </div>

                        {/* Zoom */}
                        <div className="mt-5">
                            <div className="mb-2 flex justify-between text-[11px] text-gray-500">
                                <span>Zoom</span>
                                <span>{zoom.toFixed(1)}x</span>
                            </div>

                            <input
                                type="range"
                                min="1"
                                max="2.5"
                                step="0.1"
                                value={zoom}
                                onChange={(e) => setZoom(Number(e.target.value))}
                                className="w-full accent-black"
                            />
                        </div>

                        {/* Actions */}
                        <div className="mt-5 flex items-center gap-3">

                            <button
                                onClick={() => {
                                    setCropOpen(false);
                                    setSelectedImage("");
                                }}
                                className="flex-1 rounded-md border border-gray-200 py-3 text-xs"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleSavePhoto}
                                className="flex-1 rounded-md bg-[#171717] py-3 text-xs text-white"
                            >
                                Save Photo
                            </button>

                        </div>

                    </div>
                </div>
            )}

        </div>
    );
}

export default AuthModal;
