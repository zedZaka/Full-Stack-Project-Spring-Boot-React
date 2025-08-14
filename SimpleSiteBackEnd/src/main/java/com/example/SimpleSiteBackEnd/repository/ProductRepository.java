package com.example.SimpleSiteBackEnd.repository;

import com.example.SimpleSiteBackEnd.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long> {
    // إذا أردت جلب المنتجات عبر معرف الشخص من داخل الخدمة مباشرة
//    List<Product> findByPerson_Id(Long personId);
}
