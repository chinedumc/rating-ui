import { useState } from "react";
import Star from "./Star.jsx";
import Modal from "./Modal.jsx";
import Button from "./Button.jsx"; //	 Assuming you have a Button component

const Rating = ({ color = "gold" }) => {
	const [headings, setHeadings] = useState("Rate Us");

	const [rating, setRating] = useState(0);
	const [hover, setHover] = useState(0);
	const [submitted, setSubmitted] = useState(false);

	const handleSubmit = () => {
		if (rating > 0) {
			setSubmitted(true);
		}
	};

	const changeHeading = () => {
		if (rating >= 0) {
			setHeadings("Submit Your Rating");
		}
	};

	const closeModal = () => {
		setSubmitted(false);
		setRating(0);
		setHover(0);
		setHeadings("Rate Us");
	};

	const stars = Array.from({ length: 5 }, (_, i) => i + 1);

	const feedbackMessages = ["Bad", "Poor", "Average", "Good", "Excellent"];

	// const clicked = (index) => console.log('Clicked!', index + 1);

	return (
		<div className="rating-container">
			<h2>{headings}</h2>
			{/* <p>{rating}</p> */}
			<div className="stars">
				{/* {stars.map((star, index) => ( */}
				{stars.map((star) => (
					<Star
						key={star}
						star={star}
						rating={rating}
						hover={hover}
						color={color}
						ratingClick={() => {
							setRating(star);
							changeHeading();
						}}
						hoverEnter={setHover}
						hoverLeave={() => setHover(null)}
					/>
					// <span
					// 	onClick={() => setRating(star)}
					// 	onMouseEnter={() => setHover(star)}
					// 	onMouseLeave={() => setHover(0)}
					// 	key={star}
					// 	className={`star ${star <= (hover || rating) ? "active" : ""}`}
					// >
					// 	{"\u2605"} {/* Unicode star character */}
					// </span>
				))}
			</div>
			{rating > 0 && <p className="feedback">{feedbackMessages[rating - 1]}</p>}

			<Button className='submit-btn' disabled={rating ===0} onClick={handleSubmit}>Submit</Button>

			{/* <button
				className="submit-btn"
				onClick={handleSubmit}
				disabled={rating === 0}
			>
				Submit
			</button> */}

			{/* Modal */}
			<Modal isOpen={submitted} onClose={closeModal} rating={rating} />

			{/* {submited && (
				<div className="modal-overlay">
					<div className="modal">
						<h2>Thank You!</h2>
						<p>
							You rated us {rating} star{rating > 1 ? "s" : ""}.
						</p>
						<button className="close-btn" onClick={closeModal}>
							Close
						</button>
					</div>
				</div>
			)} */}
		</div>
	);
};

export default Rating;
