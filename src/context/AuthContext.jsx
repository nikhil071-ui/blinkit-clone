import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check for persisted user on mount
    useEffect(() => {
        const storedUser = localStorage.getItem('blinkit_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = (email, password) => {
        // Simulating API call
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (email && password) {
                    const mockUser = {
                        id: '1',
                        name: 'Nikhil', // Mock name
                        email: email,
                    };
                    setUser(mockUser);
                    localStorage.setItem('blinkit_user', JSON.stringify(mockUser));
                    resolve(mockUser);
                } else {
                    reject(new Error('Invalid credentials'));
                }
            }, 800);
        });
    };

    const signup = (name, email, password) => {
        // Simulating API call
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (name && email && password) {
                    const mockUser = {
                        id: Date.now().toString(),
                        name: name,
                        email: email,
                    };
                    setUser(mockUser);
                    localStorage.setItem('blinkit_user', JSON.stringify(mockUser));
                    resolve(mockUser);
                } else {
                    reject(new Error('Please fill all fields'));
                }
            }, 800);
        });
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('blinkit_user');
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};
