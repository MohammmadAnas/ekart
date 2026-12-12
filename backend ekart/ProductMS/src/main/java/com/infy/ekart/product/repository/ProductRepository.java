package com.infy.ekart.product.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.infy.ekart.product.entity.Product;

@Repository
public interface ProductRepository extends JpaRepository<Product, Integer> {

    // Example update query (commented out for now)
    // @Modifying
    // @Transactional
    // @Query("UPDATE Product p SET p.availableQuantity = :quantity WHERE p.productId = :productId")
    // Integer updateProductQuantity(@Param("productId") Integer productId, @Param("quantity") Integer quantity);

    @Query("SELECT p FROM Product p WHERE LOWER(p.name) LIKE LOWER(CONCAT('%', :query, '%')) " +
           "OR LOWER(p.brand) LIKE LOWER(CONCAT('%', :query, '%'))")
    List<Product> searchByNameOrBrand(@Param("query") String query);
}
