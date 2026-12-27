import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import {
    clearSession,
    fetchCurrentAdmin,
    getToken,
} from '../../services/authService';

export default function ProtectedRoute({ children, allowedRoles = ['admin'] }) {
    const [status, setStatus] = useState('checking'); // checking | ok | denied

    useEffect(() => {
        let active = true;

        async function verify() {
            if (!getToken()) {
                if (active) setStatus('denied');
                return;
            }

            try {
                const user = await fetchCurrentAdmin();
                const roleName =
                    typeof user?.role === 'string' ? user.role : user?.role?.name;

                if (!roleName || !allowedRoles.includes(roleName)) {
                    clearSession();
                    if (active) setStatus('denied');
                    return;
                }

                if (active) setStatus('ok');
            } catch {
                clearSession();
                if (active) setStatus('denied');
            }
        }

        verify();
        return () => {
            active = false;
        };
    }, [allowedRoles]);

    if (status === 'checking') {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#FAF6E8] text-[#2B193D] font-semibold">
                Memverifikasi sesi...
            </div>
        );
    }

    if (status === 'denied') {
        return <Navigate to="/login" replace />;
    }

    return children;
}