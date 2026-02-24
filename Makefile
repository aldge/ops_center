PROJECT = ops_center
VERSION = $(shell date +%m%d%H%M)
GITLAB = registry.gitlab.com/cinemae
URL = $(GITLAB)/$(PROJECT)
REGISTRY_RELEASE = $(URL):$(VERSION)
REGISTRY_LATEST = $(URL):latest


build:
	docker build -t $(PROJECT):latest .

run:
	npm run dev

push:
	docker tag $(PROJECT) $(REGISTRY_RELEASE)
	docker tag $(PROJECT) $(REGISTRY_LATEST)
	docker push $(REGISTRY_RELEASE)
	docker push $(REGISTRY_LATEST)
	docker rmi $(REGISTRY_RELEASE)
	docker rmi $(REGISTRY_LATEST)
