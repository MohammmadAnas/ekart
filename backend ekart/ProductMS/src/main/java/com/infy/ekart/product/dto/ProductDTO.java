package com.infy.ekart.product.dto;

import jakarta.validation.constraints.Pattern;

public class ProductDTO {

	private Integer productId;

	@Pattern(regexp = "(?=.*[A-Za-z0-9])[A-Za-z0-9 .-]+$", message = "{product.invalid.name}")

	private String name;

	private String description;

	private String category;

	private String brand;

	private Double price;

	private Integer availableQuantity;

	public Integer getProductId() {

		return productId;

	}

	public void setProductId(Integer productId) {

		this.productId = productId;

	}

	public String getName() {

		return name;

	}

	public void setName(String name) {

		this.name = name;

	}

	public String getDescription() {

		return description;

	}

	public void setDescription(String description) {

		this.description = description;

	}

	public String getCategory() {

		return category;

	}

	public void setCategory(String category) {

		this.category = category;

	}

	public String getBrand() {

		return brand;

	}

	public void setBrand(String brand) {

		this.brand = brand;

	}

	public Double getPrice() {

		return price;

	}

	public void setPrice(Double price) {

		this.price = price;

	}

	public Integer getAvailableQuantity() {

		return availableQuantity;

	}

	public void setAvailableQuantity(Integer availableQuantity) {

		this.availableQuantity = availableQuantity;

	}

	@Override

	public int hashCode() {

		final int prime = 31;

		int result = 1;

		result = prime * result + ((availableQuantity == null) ? 0 : availableQuantity.hashCode());

		result = prime * result + ((brand == null) ? 0 : brand.hashCode());

		result = prime * result + ((category == null) ? 0 : category.hashCode());

		result = prime * result + ((description == null) ? 0 : description.hashCode());

		result = prime * result + ((name == null) ? 0 : name.hashCode());

		result = prime * result + ((price == null) ? 0 : price.hashCode());

		result = prime * result + ((productId == null) ? 0 : productId.hashCode());

		return result;

	}

	@Override

	public boolean equals(Object obj) {

		if (this == obj)

			return true;

		if (obj == null)

			return false;

		if (getClass() != obj.getClass())

			return false;

		ProductDTO other = (ProductDTO) obj;

		if (availableQuantity == null) {

			if (other.availableQuantity != null)

				return false;

		} else if (!availableQuantity.equals(other.availableQuantity))

			return false;

		if (brand == null) {

			if (other.brand != null)

				return false;

		} else if (!brand.equals(other.brand))

			return false;

		if (category == null) {

			if (other.category != null)

				return false;

		} else if (!category.equals(other.category))

			return false;

		if (description == null) {

			if (other.description != null)

				return false;

		} else if (!description.equals(other.description))

			return false;

		if (name == null) {

			if (other.name != null)

				return false;

		} else if (!name.equals(other.name))

			return false;

		if (price == null) {

			if (other.price != null)

				return false;

		} else if (!price.equals(other.price))

			return false;

		if (productId == null) {

			if (other.productId != null)

				return false;

		} else if (!productId.equals(other.productId))

			return false;

		return true;

	}

}
