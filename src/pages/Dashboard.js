

// import React, { useState, useEffect, useRef } from 'react';
// import { supabase } from '../supabase/client';
// import '../styles/Dashboard.css';

// const Dashboard = () => {
//     const [user, setUser] = useState(null);
//     const [files, setFiles] = useState([]);
//     const fileInputRef = useRef();

//     useEffect(() => {
//         const getUser = async () => {
//             const { data: { user } } = await supabase.auth.getUser();
//             setUser(user);
//         };
//         getUser();
//     }, []);

//     useEffect(() => {
//         if (user) fetchFiles();
//     }, [user]);

//     const fetchFiles = async () => {
//         const { data, error } = await supabase.storage
//             .from('user-files')
//             .list(`${user.id}/`, {
//                 limit: 100,
//                 offset: 0,
//                 sortBy: { column: 'created_at', order: 'desc' }
//             });

//         if (error) {
//             console.error('Error fetching files:', error.message);
//             return;
//         }

//         const fileData = await Promise.all(
//             data.map(async (item) => {
//                 const { data: signedURL, error: urlError } = await supabase.storage
//                     .from('user-files')
//                     .createSignedUrl(`${user.id}/${item.name}`, 3600);

//                 if (urlError) {
//                     console.error('Signed URL error:', urlError.message);
//                     return null;
//                 }

//                 return {
//                     name: item.name,
//                     url: signedURL?.signedUrl || '',
//                     size: formatBytes(item.metadata?.size || 0),
//                     modified: item.updated_at?.split('T')[0] || 'N/A',
//                 };
//             })
//         );

//         setFiles(fileData.filter(Boolean));
//     };

//     const formatBytes = (bytes) => {
//         if (bytes === 0) return '0 MB';
//         const mb = bytes / (1024 * 1024);
//         return `${mb.toFixed(1)} MB`;
//     };

//     const handleFileChange = async (e) => {
//         const file = e.target.files[0];
//         if (!file || !user) return;

//         const filePath = `${user.id}/${file.name}`;

//         const { error } = await supabase.storage.from('user-files').upload(filePath, file, {
//             upsert: true
//         });

//         if (error) {
//             console.error('Upload failed:', error.message);
//             alert('Upload failed: ' + error.message);
//         } else {
//             await fetchFiles();
//         }
//     };

//     const handleRename = async (oldName) => {
//         const newName = prompt('Enter new file name (with extension):', oldName);
//         if (!newName || newName === oldName) return;

//         const oldPath = `${user.id}/${oldName}`;
//         const newPath = `${user.id}/${newName}`;

//         const { error: copyError } = await supabase.storage.from('user-files').copy(oldPath, newPath);
//         if (copyError) {
//             alert('Rename failed: ' + copyError.message);
//         } else {
//             await supabase.storage.from('user-files').remove([oldPath]);
//             fetchFiles();
//         }
//     };

//     const handleDelete = async (name) => {
//         const path = `${user.id}/${name}`;
//         const { error } = await supabase.storage.from('user-files').remove([path]);
//         if (error) {
//             alert('Delete failed: ' + error.message);
//         } else {
//             fetchFiles();
//         }
//     };

//     const handleLogout = async () => {
//         await supabase.auth.signOut();
//         window.location.href = '/login';
//     };

//     return (
//         <div className="dashboard-wrapper">
//             <header className="dashboard-header">
//                 <div className="logo-heading" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
//                     <img src="/logo.png" alt="Logo" height="75" />
//                     <span style={{
//                         fontSize: '1.5rem',
//                         fontWeight: 'bold',
//                         fontFamily: '"Montserrat", "Segoe UI", Arial, sans-serif'
//                     }}>
//                         FileBox
//                     </span>
//                 </div>
//                 <div className="profile">
//                     <span>{user?.email}</span>
//                     <button onClick={handleLogout}>Logout</button>
//                 </div>
//             </header>

//             <main className="dashboard-main">
//                 <div className="dashboard-top">
//                     <h2>Welcome to FileBox</h2>
//                     <button className="add-btn" onClick={() => fileInputRef.current.click()}>Add File</button>
//                     <input
//                         type="file"
//                         ref={fileInputRef}
//                         style={{ display: 'none' }}
//                         onChange={handleFileChange}
//                     />
//                 </div>

//                 <div className="file-table">
//                     <table>
//                         <thead>
//                             <tr>
//                                 <th>Name</th>
//                                 <th>Modified</th>
//                                 <th>Size</th>
//                                 <th>Actions</th>
//                             </tr>
//                         </thead>
//                         <tbody>
//                             {files.length > 0 ? (
//                                 files.map((file) => (
//                                     <tr key={file.name}>
//                                         <td>{file.name}</td>
//                                         <td>{file.modified}</td>
//                                         <td>{file.size}</td>
//                                         <td>
//                                             <a href={file.url} target="_blank" rel="noreferrer">View</a>{' '}
//                                             <button onClick={() => handleRename(file.name)} className="rename-btn">Rename</button>{' '}
//                                             <button onClick={() => handleDelete(file.name)} className="delete-btn">Delete</button>
//                                         </td>
//                                     </tr>
//                                 ))
//                             ) : (
//                                 <tr><td colSpan="4" className="no-files">No files uploaded yet.</td></tr>
//                             )}
//                         </tbody>
//                     </table>
//                 </div>
//             </main>
//         </div>
//     );
// };

// export default Dashboard;


// src/pages/Dashboard.js
import React, { useState, useEffect, useRef } from 'react';
import { supabase } from '../supabase/client';
import '../styles/Dashboard.css';

const Dashboard = () => {
    const [user, setUser] = useState(null);
    const [files, setFiles] = useState([]);
    const fileInputRef = useRef();

    useEffect(() => {
        const getUser = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            setUser(user);
        };
        getUser();
    }, []);

    useEffect(() => {
        if (user) fetchFiles();
    }, [user]);

    const fetchFiles = async () => {
        const { data, error } = await supabase.storage
            .from('user-files')
            .list(`${user.id}/`, {
                limit: 100,
                offset: 0,
                sortBy: { column: 'created_at', order: 'desc' }
            });

        if (error) {
            console.error('Error fetching files:', error.message);
            return;
        }

        const fileData = await Promise.all(
            data.map(async (item) => {
                const { data: signedURL, error: urlError } = await supabase.storage
                    .from('user-files')
                    .createSignedUrl(`${user.id}/${item.name}`, 3600);

                if (urlError) {
                    console.error('Signed URL error:', urlError.message);
                    return null;
                }

                return {
                    name: item.name,
                    url: signedURL?.signedUrl || '',
                    size: formatBytes(item.metadata?.size || 0),
                    modified: item.updated_at?.split('T')[0] || 'N/A',
                };
            })
        );

        setFiles(fileData.filter(Boolean));
    };

    const formatBytes = (bytes) => {
        if (bytes === 0) return '0 MB';
        const mb = bytes / (1024 * 1024);
        return `${mb.toFixed(1)} MB`;
    };

    const handleFileChange = async (e) => {
        const selectedFiles = Array.from(e.target.files);
        if (!selectedFiles.length || !user) return;

        for (const file of selectedFiles) {
            const filePath = `${user.id}/${file.name}`;

            const { error } = await supabase.storage.from('user-files').upload(filePath, file, {
                upsert: true
            });

            if (error) {
                console.error(`Upload failed for ${file.name}:`, error.message);
                alert(`Upload failed for ${file.name}: ${error.message}`);
            }
        }

        await fetchFiles();
    };

    const handleRename = async (oldName) => {
        const newName = prompt('Enter new file name (with extension):', oldName);
        if (!newName || newName === oldName) return;

        const oldPath = `${user.id}/${oldName}`;
        const newPath = `${user.id}/${newName}`;

        const { error: copyError } = await supabase.storage.from('user-files').copy(oldPath, newPath);
        if (copyError) {
            alert('Rename failed: ' + copyError.message);
        } else {
            await supabase.storage.from('user-files').remove([oldPath]);
            fetchFiles();
        }
    };

    const handleDelete = async (name) => {
        const path = `${user.id}/${name}`;
        const { error } = await supabase.storage.from('user-files').remove([path]);
        if (error) {
            alert('Delete failed: ' + error.message);
        } else {
            fetchFiles();
        }
    };

    const handleLogout = async () => {
        await supabase.auth.signOut();
        window.location.href = '/login';
    };

    return (
        <div className="dashboard-wrapper">
            <header className="dashboard-header">
                <div className="logo-heading" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <img src="/logo.png" alt="Logo" height="75" />
                    <span style={{
                        fontSize: '1.5rem',
                        fontWeight: 'bold',
                        fontFamily: '"Montserrat", "Segoe UI", Arial, sans-serif'
                    }}>
                        FileBox
                    </span>
                </div>
                <div className="profile">
                    <span>{user?.email}</span>
                    <button onClick={handleLogout}>Logout</button>
                </div>
            </header>

            <main className="dashboard-main">
                <div className="dashboard-top">
                    <h2>Welcome to FileBox</h2>
                    <button className="add-btn" onClick={() => fileInputRef.current.click()}>Add File</button>
                    <input
                        type="file"
                        ref={fileInputRef}
                        multiple
                        style={{ display: 'none' }}
                        onChange={handleFileChange}
                    />
                </div>

                <div className="file-table">
                    <table>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Modified</th>
                                <th>Size</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {files.length > 0 ? (
                                files.map((file) => (
                                    <tr key={file.name}>
                                        <td>{file.name}</td>
                                        <td>{file.modified}</td>
                                        <td>{file.size}</td>
                                        <td>
                                            <a href={file.url} target="_blank" rel="noreferrer">View</a>{' '}
                                            <button onClick={() => handleRename(file.name)} className="rename-btn">Rename</button>{' '}
                                            <button onClick={() => handleDelete(file.name)} className="delete-btn">Delete</button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr><td colSpan="4" className="no-files">No files uploaded yet.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
