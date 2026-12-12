package com.infy.ekart.product.service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.infy.ekart.product.dto.ProductDTO;
import com.infy.ekart.product.entity.Product;
import com.infy.ekart.product.exception.EKartProductException;
import com.infy.ekart.product.repository.ProductRepository;

import jakarta.transaction.Transactional;

@Service("CustomerProductService")
public class CustomerProductServiceImpl implements CustomerProductService {

    @Autowired
    private ProductRepository productRepository;

    private final ModelMapper modelMapper = new ModelMapper();

    @Override
    public List<ProductDTO> getAllProducts() throws EKartProductException {
        List<Product> products = productRepository.findAll();
        return products.stream()
                .map(product -> modelMapper.map(product, ProductDTO.class))
                .collect(Collectors.toList());
    }

    @Override
    public ProductDTO getProductById(Integer productId) throws EKartProductException {
        Optional<Product> optionalProduct = productRepository.findById(productId);
        if (optionalProduct.isEmpty()) {
            throw new EKartProductException("ProductService.PRODUCT_NOT_AVAILABLE");
        }
        return modelMapper.map(optionalProduct.get(), ProductDTO.class);
    }

    @Override
    public void reduceAvailableQuantity(Integer productId, Integer quantity) throws EKartProductException {
        Optional<Product> optionalProduct = productRepository.findById(productId);
        if (optionalProduct.isEmpty()) {
            throw new EKartProductException("ProductService.PRODUCT_NOT_AVAILABLE");
        }

        Product product = optionalProduct.get();
        int updatedQuantity = product.getAvailableQuantity() - quantity;
        product.setAvailableQuantity(updatedQuantity);

        // JPA will persist changes automatically because of @Transactional
        // Alternatively, you could explicitly call productRepository.save(product);
    }

    @Override
    @Transactional
    public List<ProductDTO> searchProducts(String query) {
        List<Product> products = productRepository.searchByNameOrBrand(query);
        return products.stream()
                .map(product -> modelMapper.map(product, ProductDTO.class))
                .collect(Collectors.toList());
    }
}
