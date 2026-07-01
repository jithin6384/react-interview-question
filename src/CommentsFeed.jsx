import React, { useEffect, useRef, useState } from "react";
import './CommentFeed.css'
function CommentsFeed() {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [highlightIds, setHighlightIds] = useState([]); 

  const lastIdRef = useRef(null);

  useEffect(() => {
    const fetchInitialComments = async () => {
      try {
        setLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 1000));

        setError("");

        const res = await fetch("http://localhost:3001/comments?_limit=20");

        if (!res.ok) {
          throw new Error("Failed to fetch comments");
        }

        const data = await res.json();

        const sortedComments = [...data].sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );

        setComments(sortedComments);

        if (sortedComments.length > 0) {
          lastIdRef.current = sortedComments[0].id;
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchInitialComments();
  }, []);

  useEffect(() => {
    const intervalId = setInterval(async () => {
        console.log("lastIDref ", lastIdRef.current)
      if (!lastIdRef.current) return;
     
      try {
        const res = await fetch(
           `http://localhost:3001/comments?id_gte=${lastIdRef.current}&_limit=6`
        );
        // `http://localhost:3001/comments?id_gte=20&_limit=6`
        
        if (!res.ok) {
          throw new Error("Failed to fetch latest comments");
        }

        let newComments = await res.json();
       
        if ( newComments.length <= 1) return;
     newComments = newComments.slice(1).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt) );
     
    //  const updatedComments = [...newComments, ...comments];

    setComments((prev) => {

        const uniqueIDs =new Set(prev.map(comment => comment.id))
        const uniqueComments = newComments
                               .filter((comment) => !uniqueIDs.has(comment.id))
    
         if(uniqueComments.length == 0) {
            return prev;
         }

        const newIds = uniqueComments.map((comment) => comment.id);
         setHighlightIds(prev =>  [...prev,...newIds]
         )


         setTimeout(() => {
            setHighlightIds(prev => {
                return prev.filter((id) => !newIds.includes(id))
            } )
         }, 8000)

        lastIdRef.current = uniqueComments[0].id;
         
        return [...uniqueComments, ...prev]
    })


      } catch (err) {
        console.error(err);
      }
    }, 5000);

    return () => clearInterval(intervalId);
  }, []);

  if (loading) {
    return <p>Loading comments...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
  <div>
    <h2>Comments</h2>

    {comments.map((comment, index) => (
        <div key={comment.id} className={highlightIds.includes(comment.id) ? "highlight" : ""}>
        <h4>Comment {index + 1}</h4>

        <p>{comment.text}</p>
        <small>{comment.createdAt}</small>
        </div>
    ))}
  </div>
  );
}

export default CommentsFeed;