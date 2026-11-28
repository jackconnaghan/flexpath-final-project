package org.example.models;

// models/WishListBookDetail.java
public record WishListBookWithReview(
        long id,
        String title,
        String author,
        Integer pubYear,
        String isbn13,
        Integer pages,
        String review_text,
        Long review_id,
        boolean is_public
//        Integer star_rating
) {
}
