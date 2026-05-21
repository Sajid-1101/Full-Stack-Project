
import { useContext, useState } from "react";
import AuthLayout from "../components/AuthLayout";
import { useNavigate, Link } from "react-router";
import Input from "../Inputs/Input";
import { validateEmail } from "../utils/helper";
import axiosInstance from "../utils/axiosInstance";
import { API_PATH } from "../utils/apiPath";
import { UserContext } from "../context/UserContext";
import toast from "react-hot-toast";

const Register = () => {
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");
	const [team, setTeam] = useState("");
	const [workType, setWorkType] = useState("");

	const navigate = useNavigate();
	const { updateUser } = useContext(UserContext);

	const handleRegister = async (e) => {
		e.preventDefault();

		if (!name) {
			toast.error("Please enter your name");
			return;
		}

		if (!validateEmail(email)) {
			toast.error("Please enter a valid email address");
			return;
		}

		if (!password || password.length < 8) {
			toast.error("Please enter a password with at least 8 characters");
			return;
		}

		if (password !== confirmPassword) {
			toast.error("Passwords do not match");
			return;
		}

		if (!team) {
			toast.error("Please select a team");
			return;
		}

		if (!workType) {
			toast.error("Please select a work type");
			return;
		}

		try {
			const response = await axiosInstance.post(API_PATH.AUTH.REGISTER, {
				name,
				email,
				password,
				team,
				workType,
			});

			const { token, role } = response.data;

			if (token) {
				toast.success("Registration successful");
				localStorage.setItem("token", token);
				updateUser(response.data);

				if (role === "admin") {
					navigate("/admin/dashboard");
				} else if (role === "employee") {
					navigate("/user/dashboard");
				} else {
					navigate("/login");
				}
			}
		} catch (error) {
			if (error.response && error.response.data.message) {
				toast.error(error.response.data.message);
			} else {
				toast.error("Something went wrong. Please try again.");
			}
		}
	};

	return (
		<AuthLayout>
			<div className="lg:w-[70%] h-3/4 md:h-full flex flex-col justify-center gap-2">
				<h3 className="text-xl font-semibold text-black">Register</h3>
				<p className="text-xs text-slate-400 mt-1 mb-6">
					Please enter your details to create a new account
				</p>

				<form onSubmit={handleRegister}>
					<Input
						value={name}
						onChange={(e) => setName(e.target.value)}
						label="Name"
						placeholder="Max Mustermann"
						type="text"
					/>

					<Input
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						label="Email address"
						placeholder="max@example.com"
						type="text"
					/>

					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<Input
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							label="Password"
							placeholder="At least 8 characters"
							type="password"
						/>

						<Input
							value={confirmPassword}
							onChange={(e) => setConfirmPassword(e.target.value)}
							label="Confirm password"
							placeholder="Repeat password"
							type="password"
						/>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
					<div className="flex flex-col gap-1">
						<label htmlFor="team" className="text-[13px] text-slate-100">
							Team
						</label>
						<div className="input-box focus-within:ring-2 focus-within:ring-primary/50 transition-all text-slate-400">
							<select
								id="team"
								value={team}
								onChange={(e) => setTeam(e.target.value)}
								className="w-full bg-white text-slate-400 outline-none py-1"
							>
								<option value="">Select a team</option>
								<option value="Sales">Sales</option>
								<option value="Marketing">Marketing</option>
								<option value="Management">Management</option>
							</select>
						</div>
					</div>

					<div className="flex flex-col gap-1">
						<label htmlFor="workType" className="text-[13px] text-slate-800">
							Work type
						</label>
						<div className="input-box focus-within:ring-2 focus-within:ring-primary/50 transition-all text-slate-400">
							<select
								id="workType"
								value={workType}
								onChange={(e) => setWorkType(e.target.value)}
								className="w-full bg-white text-slate-400 outline-none py-1"
							>
								<option value="">Select work type</option>
								<option value="full-time">Full-time</option>
								<option value="part-time">Part-time</option>
							</select>
						</div>
					</div>
				</div>

				<button type="submit" className="btn-primary">
						REGISTER
					</button>
					<p className="text-sm text-slate-600 mt-3">
						Already have an account? <Link to="/login" className="text-primary font-medium">Sign in</Link>
					</p>
				</form>
			</div>
		</AuthLayout>
	);
};

export default Register;
