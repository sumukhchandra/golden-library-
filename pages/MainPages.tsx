
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookType, useAuth, useHistory } from '../types';
import { HomeSlideshow, BookCarousel, BookCard } from '../components/BookDisplay';
import { useSavedBooks } from '../types';
import { CREATION_TOOLS } from '../constants';
import { DynamicIcon } from '../components/common/Icons';


export const HomePage: React.FC = () => {
    // In the future, you would fetch books from an API here
    const books: Book[] = [];

    return (
        <div>
            {books.length > 0 ? (
                <>
                    <HomeSlideshow books={books} />
                    <BookCarousel title="Trending Comics" books={books.filter(b => b.type === BookType.COMIC)} />
                    <BookCarousel title="Latest Manga" books={books.filter(b => b.type === BookType.MANGA)} />
                    <BookCarousel title="Popular Novels" books={books.filter(b => b.type === BookType.NOVEL)} />
                </>
            ) : (
                <div className="text-center py-20">
                    <p className="text-xl text-gray-400">No books available at the moment.</p>
                    <p className="text-gray-500 mt-2">Please check back later.</p>
                </div>
            )}
        </div>
    );
};

export const CategoryPage: React.FC<{ type: BookType, title: string }> = ({ type, title }) => {
    // In the future, you would fetch books from an API here
    const books: Book[] = [];
    const categoryBooks = books.filter(b => b.type === type);
    const mostLiked = categoryBooks.slice(0, 10);

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-4xl sm:text-5xl font-bold text-[#D4AF37] font-serif mb-8">{title}</h1>
            {books.length > 0 ? (
                <>
                    <div className="mb-12">
                        <BookCarousel title="Most Liked" books={mostLiked} />
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">All {title}</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
                        {categoryBooks.map(book => (
                            <BookCard key={book.id} book={book} />
                        ))}
                    </div>
                </>
            ) : (
                <div className="text-center py-20">
                    <p className="text-xl text-gray-400">No books available in this category yet.</p>
                    <p className="text-gray-500 mt-2">Please check back later.</p>
                </div>
            )}
        </div>
    );
};

export const SavedListPage: React.FC = () => {
    const { savedBooks, toggleSaveBook } = useSavedBooks();

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-4xl sm:text-5xl font-bold text-[#D4AF37] font-serif mb-8">My Saved List</h1>
            {savedBooks.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
                    {savedBooks.map(book => (
                        <BookCard key={book.id} book={book} onRemove={() => toggleSaveBook(book)} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20">
                    <p className="text-xl text-gray-400">Your saved list is empty.</p>
                    <p className="text-gray-500 mt-2">Click the bookmark icon on any book to save it here.</p>
                </div>
            )}
        </div>
    );
};

export const CommunityPage: React.FC = () => {
    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-4xl sm:text-5xl font-bold text-[#D4AF37] font-serif mb-8">Community Hub</h1>
            <div className="bg-black/30 p-8 rounded-lg border border-[#D4AF37]/20">
                <p className="text-2xl text-center text-gray-300">
                    Real-time chat and community features are coming soon!
                </p>
                <p className="text-lg text-center text-gray-500 mt-4">
                    This is where you'll be able to join discussion channels, chat with other readers, and share your thoughts.
                </p>
            </div>
        </div>
    );
};

export const CreatePage: React.FC = () => {
    const [title, setTitle] = useState('');
    const [bookType, setBookType] = useState<BookType>(BookType.NOVEL);
    const [bookFile, setBookFile] = useState<File | null>(null);
    const [coverImage, setCoverImage] = useState<File | null>(null);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, setFile: (file: File | null) => void) => {
        if (e.target.files) {
            setFile(e.target.files[0]);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!title || !bookFile || !coverImage) {
            setError('Please fill in all fields and upload both files.');
            return;
        }

        // Here you would typically handle the file uploads and create the book object
        console.log({
            title,
            bookType,
            bookFile,
            coverImage,
        });

        // Mock navigation to "My Books" page after successful creation
        navigate('/my-books');
    };

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-4xl sm:text-5xl font-bold text-[#D4AF37] font-serif mb-8">Add a New Book</h1>
            <div className="max-w-2xl mx-auto bg-black/30 p-8 rounded-lg border border-[#D4AF37]/20">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="title" className="text-sm font-medium text-gray-400">Book Title</label>
                        <input
                            id="title"
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                            className="mt-1 block w-full bg-transparent border-0 border-b-2 border-gray-600 focus:border-[#D4AF37] focus:ring-0 text-white p-2 transition duration-300"
                            placeholder="e.g., The Great Gatsby"
                        />
                    </div>
                    <div>
                        <label htmlFor="bookType" className="text-sm font-medium text-gray-400">Book Type</label>
                        <select
                            id="bookType"
                            value={bookType}
                            onChange={(e) => setBookType(e.target.value as BookType)}
                            required
                            className="mt-1 block w-full bg-transparent border-0 border-b-2 border-gray-600 focus:border-[#D4AF37] focus:ring-0 text-white p-2 transition duration-300"
                        >
                            {Object.values(BookType).map((type) => (
                                <option key={type} value={type} className="bg-black/80 text-white">{type}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="coverImage" className="text-sm font-medium text-gray-400">Cover Image</label>
                        <input
                            id="coverImage"
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleFileChange(e, setCoverImage)}
                            required
                            className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#D4AF37] file:text-black hover:file:bg-[#FFD700]"
                        />
                    </div>
                    <div>
                        <label htmlFor="bookFile" className="text-sm font-medium text-gray-400">Book File</label>
                        <input
                            id="bookFile"
                            type="file"
                            onChange={(e) => handleFileChange(e, setBookFile)}
                            required
                            className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#D4AF37] file:text-black hover:file:bg-[#FFD700]"
                        />
                    </div>
                    {error && <p className="text-red-400 text-sm text-center">{error}</p>}
                    <div>
                        <button
                            type="submit"
                            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-bold text-black bg-[#D4AF37] hover:bg-[#FFD700] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#FFD700] transition-transform hover:scale-105 duration-300"
                        >
                            Add Book
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export const ProfilePage: React.FC = () => {
    const { user } = useAuth();
    const { savedBooks, toggleSaveBook } = useSavedBooks();
    const { history } = useHistory();

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-4xl sm:text-5xl font-bold text-[#D4AF37] font-serif mb-8">My Profile</h1>
            
            <div className="bg-black/30 p-6 rounded-lg border border-[#D4AF37]/20 mb-12">
                 <h2 className="text-2xl font-bold text-white mb-4">Account Details</h2>
                 <div className="space-y-2 text-lg">
                     <p className="text-gray-400">Email: <span className="text-white font-medium">{user?.email}</span></p>
                     <p className="text-gray-400">Role: <span className="text-white font-medium capitalize">{user?.role}</span></p>
                 </div>
            </div>

            <h2 className="text-3xl font-bold text-white mb-6">My Saved Books</h2>
            {savedBooks.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
                    {savedBooks.map(book => (
                        <BookCard key={book.id} book={book} onRemove={() => toggleSaveBook(book)} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 bg-black/20 rounded-lg">
                    <p className="text-xl text-gray-400">You haven't saved any books yet.</p>
                    <p className="text-gray-500 mt-2">Click the bookmark icon on any book to add it to your collection.</p>
                </div>
            )}

            <div className="mt-12">
                <h2 className="text-3xl font-bold text-white mb-6">Reading History</h2>
                {history.length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
                        {history.map(book => (
                            <BookCard key={book.id} book={book} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-black/20 rounded-lg">
                        <p className="text-xl text-gray-400">Your reading history is empty.</p>
                        <p className="text-gray-500 mt-2">Click on any book cover to add it to your history.</p>
                    </div>
                )}
            </div>
        </div>
    );
};