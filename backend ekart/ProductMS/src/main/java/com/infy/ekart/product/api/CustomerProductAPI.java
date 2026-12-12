package com.infy.ekart.product.api;

import java.util.List;

import org.apache.commons.logging.Log;
import org.apache.commons.logging.LogFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.env.Environment;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.infy.ekart.product.dto.ProductDTO;
import com.infy.ekart.product.exception.EKartProductException;
import com.infy.ekart.product.service.CustomerProductServiceImpl;

@RestController()
@RequestMapping(value = "/product-api")
public class CustomerProductAPI {

	@Autowired
	private CustomerProductServiceImpl customerProductService;
	@Autowired
	private Environment environment;
	Log logger = LogFactory.getLog(CustomerProductAPI.class);

	// Get all the product details by calling getAllProducts() of
	// CustomerProductService and return the same
	@GetMapping(value = "/products")
	public ResponseEntity<List<ProductDTO>> getAllProducts() throws EKartProductException {

		List<ProductDTO> l1 = customerProductService.getAllProducts();

		return new ResponseEntity<>(l1, HttpStatus.OK);

	}

	// Get the specific product by calling getProductById() of
	// CustomerProductService and return the same
	@GetMapping(value = "/product/{productId}")
	public ResponseEntity<ProductDTO> getProductById(@PathVariable Integer productId) throws EKartProductException {

		ProductDTO p = customerProductService.getProductById(productId);

		return new ResponseEntity<>(p, HttpStatus.OK);
	}

	@GetMapping(value = "/products/search")
	public ResponseEntity<List<ProductDTO>> searchProducts(@RequestParam String query) throws EKartProductException {

		List<ProductDTO> p = customerProductService.searchProducts(query);

		return new ResponseEntity<>(p, HttpStatus.OK);
	}
	// reduce the available quantity of product by calling reduceAvailableQuantity()
	// of CustomerProductService and return the message with property as
	// ProductAPI.REDUCE_QUANTITY_SUCCESSFULL

	@PutMapping(value = "/update/{productId}")
	public ResponseEntity<String> reduceAvailableQuantity(@PathVariable Integer productId,
			@RequestBody Integer quantity) throws EKartProductException {
		customerProductService.reduceAvailableQuantity(productId, quantity);

		String msg = environment.getProperty("ProductAPI.REDUCE_QUANTITY_SUCCESSFULL");

		return new ResponseEntity<>(msg, HttpStatus.OK);

	}
}
