
 // TODO(P502) : Étape 5.
 // Page d'accueil : présentation et les derniers articles.

import { useState } from "react";
 import { useOutletContext } from "react-router";
import ArticleCard from "../components/ArticleCard.jsx";
import { articlesDeTest } from "../donnees-test.js";
import BarreRecherche from "../components/BarreRecherche.jsx";
import CommentaireForm from "../components/CommentaireForm.jsx";
import {commentairesDeTest} from "../donnees-test.js";

export default function Accueil() {
  const { favoris, onBasculerFavori } = useOutletContext();
  const [valeurRecherche, setValeurRecherche] = useState("");


 const [commentaires, setCommentaires] = useState(commentairesDeTest);
 const onAjouterCommentaire = (commentaire) => {
  setCommentaires((anciensCommentaires) => [
    ...anciensCommentaires,
    commentaire
  ]);
};

const articlesFiltres = articlesDeTest.filter((article) =>
    article.title.toLowerCase().includes(valeurRecherche.toLowerCase())
  );
  return (
    <div>
      <h1>Accueil</h1>
      <p>Bienvenue sur le blog de Teranga !</p>

      <h2>Derniers articles</h2>

      <BarreRecherche
        valeur={valeurRecherche}
        onChangement={setValeurRecherche}
      />

      {favoris.length > 0 && (
  <p>
    Vous avez {favoris.length} article{favoris.length > 1 ? "s" : ""}
    favori{favoris.length > 1 ? "s" : ""}.
  </p>
)}
{favoris.length === 0 && (
  <p>Vous n'avez pas encore d'articles favoris.</p>
)}

      <div className="articles-list">
        {articlesFiltres.map((article) => (
          <ArticleCard
            key={article.id}
            article={article}
            estFavori={favoris.includes(article.id)}
            onBasculerFavori={onBasculerFavori}
          />
        ))}
      </div>
      <h2>Commentaires</h2>
      <CommentaireForm onAjouter={(commentaire) => onAjouterCommentaire(commentaire)} />
      <ul>
        {commentaires.map((commentaire, index) => (
          <li key={index}>
            <p>
  <strong>{commentaire.nom || commentaire.name}</strong> :
  {commentaire.message || commentaire.body}
</p>
          </li>
        ))}
      </ul>
    </div>
  );
}