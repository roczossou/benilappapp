import React from "react";
import { useParams, Link } from "react-router-dom";
import { blogApi } from "../services/endpoints";
import { useApiQuery } from "../hooks/useApi";
import LoadingSpinner from "../components/Common/LoadingSpinner";

const BlogDetailPage = () => {
  const { slug } = useParams();

  const { data: article, isLoading, error } = useApiQuery(
    ["article", slug],
    () => blogApi.getArticle(slug),
    { enabled: !!slug }
  );

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0B1119] flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="min-h-screen bg-[#0B1119] flex flex-col items-center justify-center text-white px-4">
        <h1 className="text-2xl font-bold mb-4">Article non trouvé</h1>
        <p className="text-gray-400 mb-6">L'article que vous recherchez n'existe pas ou a été supprimé.</p>
        <Link to="/blog" className="text-[#2D9BD2] hover:underline">
          ← Retour au blog
        </Link>
      </div>
    );
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-[#0B1119]">
      {/* Header avec image */}
      <div className="relative h-[400px] w-full overflow-hidden">
        <img
          src={article.featured_image || "/placeholder.jpg"}
          alt={article.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1119] via-[#0B1119]/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 max-w-4xl mx-auto">
          <Link to="/blog" className="text-[#2D9BD2] hover:underline mb-4 inline-block">
            ← Retour au blog
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {article.title}
          </h1>
          <div className="flex items-center gap-4 text-sm text-gray-400">
            <span className="px-3 py-1 rounded-full bg-[#2D9BD2]/20 text-[#2D9BD2]">
              {article.category?.name || "Article"}
            </span>
            <span>{formatDate(article.published_at)}</span>
            <span>Par {article.author_name || "Équipe BeniLab"}</span>
          </div>
        </div>
      </div>

      {/* Contenu */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="prose prose-invert prose-lg max-w-none">
          <div dangerouslySetInnerHTML={{ __html: article.content }} />
        </div>

        {/* Tags */}
        {article.tags && article.tags.length > 0 && (
          <div className="mt-8 pt-8 border-t border-gray-800">
            <h3 className="text-white font-semibold mb-3">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <span
                  key={tag.id || tag.name}
                  className="px-3 py-1 rounded-full bg-gray-800 text-gray-300 text-sm"
                >
                  #{tag.name}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogDetailPage;
