import React from 'react';
import { Link } from 'react-router-dom';
import { BookCard } from '../components/BookDisplay';
import { useAuth } from '../types';

// Mock data for books created by the user
const mockUserBooks = [
    // This will be populated with books created by the user
];

export const MyBooksPage: React.FC = () => {
    const { user } = useAuth();

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl sm:text-5xl font-bold text-[#D4AF37] font-serif">My Books</h1>
                <Link to="/create">
                    <button className="bg-[#D4AF37] text-black font-bold rounded-lg px-6 py-3 hover:bg-[#FFD700] transition-colors">
                        Add New Book
                    </button>
                </Link>
            </div>

            {mockUserBooks.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
                    {mockUserBooks.map(book => (
                        <div key={book.id} className="relative">
                            <BookCard book={book} />
                            <div className="absolute top-2 right-2 flex flex-col gap-2">
                                <button className="bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600">
                                    Edit
                                </button>
                                <button className="bg-green-500 text-white p-2 rounded-full hover:bg-green-600">
                                    Publish to Global
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 bg-black/20 rounded-lg">
                    <p className="text-xl text-gray-400">You haven't created any books yet.</p>
                    <p className="text-gray-500 mt-2">Click the "Add New Book" button to get started.</p>
                </div>
            )}
        </div>
    );
};