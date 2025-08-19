import React from 'react';

const ErrorPage: React.FC<{ error: Error }> = ({ error }) => {
    return (
        <div style={{ textAlign: 'center', padding: '50px' }}>
            <h1>Something went wrong!</h1>
            <p>{error.message}</p>
            <p>Please try again later or contact support.</p>
        </div>
    );
};

export default ErrorPage;