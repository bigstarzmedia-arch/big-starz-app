# Community Feed
Tabs For You/Following/Trending/Characters. Ranking SQL: select *, (likes*3+comments*5+remixes*8+watch_seconds+rewatches*4) / power(extract(epoch from now()-created_at)/3600+2,1.5) score from videos order by score desc;
Remix lineage: with recursive lineage as(select * from videos where id=$1 union all select v.* from videos v join lineage l on v.id=l.remix_of_video_id) select * from lineage;
Cards: prompt chip, avatar, @character badge, like/comment/remix/share, Remix of @creator.
