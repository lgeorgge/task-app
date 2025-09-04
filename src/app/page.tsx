const Home = () => {
	return (
		<div className="min-h-screen bg-gray-100 flex items-center justify-center">
			<div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden">
				<div className="p-6">
					<h1 className="text-2xl font-bold text-gray-900 mb-4">Welcome to the Task App</h1>
					<p className="text-gray-600 mb-4">This is a test to verify Tailwind autocomplete is working.</p>
					<button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
						Test Button
					</button>
				</div>
			</div>
		</div>
	);
};

export default Home;
