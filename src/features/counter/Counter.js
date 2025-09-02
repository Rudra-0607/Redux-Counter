import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  increment,
  decrement,
  incrementByAmount,
  decrementByAmount,
  reset,
  clearStatus,
  fetchCount,
} from './counterSlice';
import { FaPlus, FaMinus, FaRedo, FaTrash, FaSync } from 'react-icons/fa';

const Counter = () => {
  const count = useSelector((state) => state.counter.value);
  const status = useSelector((state) => state.counter.status);
  const dispatch = useDispatch();
  const [amount, setAmount] = useState(5);

  const statusColor = (status) => {
    switch (status) {
      case 'loading':
        return 'text-yellow-500 animate-pulse';
      case 'succeeded':
        return 'text-green-500';
      case 'failed':
        return 'text-red-500';
      default:
        return 'text-gray-500';
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md text-center">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-6">
          Quantum Counter ⚛️
        </h1>
        <div className="text-7xl font-mono text-blue-600 mb-8 select-none">
          {count}
        </div>

        {/* Increment/Decrement Buttons */}
        <div className="flex justify-center space-x-4 mb-6">
          <button
            onClick={() => dispatch(increment())}
            className="flex items-center space-x-2 bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition duration-300 transform hover:scale-105 shadow-md"
          >
            <FaPlus />
            <span>Add One</span>
          </button>
          <button
            onClick={() => dispatch(decrement())}
            className="flex items-center space-x-2 bg-red-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-red-700 transition duration-300 transform hover:scale-105 shadow-md"
          >
            <FaMinus />
            <span>Subtract One</span>
          </button>
        </div>

        {/* Amount Input and Buttons */}
        <div className="flex flex-col items-center space-y-4 mb-6">
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-full p-3 text-center border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
          />
          <div className="flex space-x-4 w-full">
            <button
              onClick={() => dispatch(incrementByAmount(amount))}
              className="flex-1 bg-green-500 text-white py-3 px-4 rounded-lg font-semibold hover:bg-green-600 transition duration-300"
            >
              Add by Value
            </button>
            <button
              onClick={() => dispatch(decrementByAmount(amount))}
              className="flex-1 bg-purple-500 text-white py-3 px-4 rounded-lg font-semibold hover:bg-purple-600 transition duration-300"
            >
              Subtract by Value
            </button>
          </div>
          <button
            onClick={() => dispatch(fetchCount(amount))}
            className="w-full bg-cyan-500 text-white py-3 px-4 rounded-lg font-semibold hover:bg-cyan-600 transition duration-300 flex items-center justify-center space-x-2"
          >
            <FaSync />
            <span>Async Update</span>
          </button>
        </div>

        {/* New Functionality Buttons */}
        <div className="flex justify-center space-x-4 mb-4">
          <button
            onClick={() => dispatch(reset())}
            className="flex items-center space-x-2 bg-gray-500 text-white py-2 px-4 rounded-lg font-semibold hover:bg-gray-600 transition duration-300"
          >
            <FaRedo />
            <span>Reset</span>
          </button>
          <button
            onClick={() => dispatch(clearStatus())}
            className="flex items-center space-x-2 bg-gray-300 text-gray-800 py-2 px-4 rounded-lg font-semibold hover:bg-gray-400 transition duration-300"
          >
            <FaTrash />
            <span>Clear Status</span>
          </button>
        </div>

        {/* Status Display */}
        <div className="text-sm mt-4">
          <span className="font-bold">Status:</span>{' '}
          <span className={`font-semibold ${statusColor(status)}`}>
            {status}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Counter;