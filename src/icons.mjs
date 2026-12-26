// 全アイコンを分類ごとにまとめる
import { imageStudio, modelWork, textStudio } from "./icons/aistudio.mjs";
import { aiwork } from "./icons/aiwork.mjs";
import { animals } from "./icons/animals.mjs";
import { arrows } from "./icons/arrows.mjs";
import { contractWork, estateWork, penWork, peopleWork, promptWork, videoWork } from "./icons/atelier.mjs";
import { borderSides, galleryViews, lightLevels, playbackSteps, readingDirections, seatPostures, shutterTimers, turnGuides } from "./icons/basics.mjs";
import { beauty } from "./icons/beauty.mjs";
import { body } from "./icons/body.mjs";
import {
  accidents, arranging, building, chartForms, extras, lodges, moods, pantry, planning, publicLife, snowAndWater, systems, visuals, wayfinding, wellness,
} from "./icons/broad.mjs";
import { callings } from "./icons/callings.mjs";
import { campus } from "./icons/campus.mjs";
import { homesite, lawdesk, talent } from "./icons/careers.mjs";
import { charts } from "./icons/charts.mjs";
import { electronics, laboratory } from "./icons/circuits.mjs";
import { clinic } from "./icons/clinic.mjs";
import {
  audioCombos, bookCombos, carCombos, chartCombos, clipCombos, clockCombos, contractCombos, dataCombos, deviceCombos, documentCombos, estateCombos,
  folderCombos, guardCombos, imageCombos, jobCombos, layerCombos, messageCombos, personCombos, photoCombos, placeCombos, robotCombos, shopCombos,
  socialCombos, tableCombos, truckCombos,
} from "./icons/combos.mjs";
import { commerce } from "./icons/commerce.mjs";
import { cosmos, days, everyday } from "./icons/commons.mjs";
import { controls } from "./icons/controls.mjs";
import { cooking } from "./icons/cooking.mjs";
import { drawingTools, editing, photography, retouching } from "./icons/creative.mjs";
import { creatures } from "./icons/creatures.mjs";
import { furnishings, handyItems, moreAnimals, outdoorGoods } from "./icons/curios.mjs";
import { dev } from "./icons/dev.mjs";
import { device } from "./icons/device.mjs";
import { arrowForms, arrowSets, levels, moneySigns } from "./icons/directions.mjs";
import { dishes, harvest } from "./icons/dishes.mjs";
import { emotions } from "./icons/emotions.mjs";
import { dataFlow, engineering } from "./icons/engineering.mjs";
import { estate } from "./icons/estate.mjs";
import { fantasy } from "./icons/fantasy.mjs";
import { fashion } from "./icons/fashion.mjs";
import { emergencies, farmwork, greenEnergy, machinery } from "./icons/fieldwork.mjs";
import { accountFeatures, chatFeatures, shoppingFeatures, writingFeatures } from "./icons/features.mjs";
import { files } from "./icons/files.mjs";
import { finance } from "./icons/finance.mjs";
import { folders } from "./icons/folders.mjs";
import { food } from "./icons/food.mjs";
import { analysisCharts, fileFormats } from "./icons/formats.mjs";
import { chatMarks, framedMarks, monitorMarks, phoneMarks, shieldMarks } from "./icons/framed.mjs";
import { scanTargets, tallyMarks, wifiStrength } from "./icons/readings.mjs";
import { gadgets } from "./icons/gadgets.mjs";
import { composing, generation } from "./icons/genwork.mjs";
import { gestures } from "./icons/gestures.mjs";
import { health } from "./icons/health.mjs";
import { gardening, homeGoods } from "./icons/home-goods.mjs";
import { carParts, homeTech, naturalThings } from "./icons/household-tech.mjs";
import { hr } from "./icons/hr.mjs";
import { image } from "./icons/image.mjs";
import { imagegen } from "./icons/imagegen.mjs";
import { generationCraft, imageCraft, selectionTools, typeCraft } from "./icons/imaging.mjs";
import { energy, factory, farming } from "./icons/industry.mjs";
import { infra } from "./icons/infra.mjs";
import {
  babyCouplings, buildingCouplings, diningCouplings, footageCouplings, lampCouplings, makingCouplings, plantCouplings,
  clothesCouplings, policyCouplings, postCouplings, resourceCouplings, rideCouplings, toothCouplings,
} from "./icons/couplings.mjs";
import { airflows, batteryPercents, featureStops, iceGear, itemSpreads, pointingGear, priceTags } from "./icons/measures.mjs";
import { batteryStates, carClimate, caretMoves, fineSpeeds, flexLayouts, gameButtons, insetWindows, strokeSizes, temperatures } from "./icons/consoles.mjs";
import { cafeTandems, gearTandems, landTandems, maskTandems, materialTandems, sortingTandems, staffTandems } from "./icons/tandems.mjs";
import { apertureValues, aspectRatios, exposureSteps } from "./icons/readouts.mjs";
import {
  currencyCodes, moreFrameRates, moreQualities, quarters, timeZones, valueTypes, webCalls, webResults,
} from "./icons/tokens.mjs";
import { inputFields, roadWarnings } from "./icons/fields.mjs";
import {
  appliancePairings, cropPairings, energyPairings, healthPairings, homePairings, lawPairings, letterPairings, mediaPairings,
  memberPairings, moneyPairings, partyPairings, quotePairings, secretPairings, storagePairings,
} from "./icons/pairings.mjs";
import {
  aimDuets, cookieDuets, cutDuets, dropperDuets, flashDuets, growthDuets, pieDuets, renewalDuets, seedDuets, termsDuets,
} from "./icons/duets.mjs";
import {
  chatTopics, coveredThings, eventDays, facilitySigns, houseFeatures, mapPins, mindsets, numberedPins, offerings, phoneUses,
  purposeBuildings, screenUses, surveyBoards, webPages, themedBooks, themedFiles, themedFolders, themedSearches, themedTickets, workers,
} from "./icons/vignettes.mjs";
import { instruments } from "./icons/instruments.mjs";
import { interfaces } from "./icons/interface.mjs";
import { journey, parties } from "./icons/journey.mjs";
import { layout } from "./icons/layout.mjs";
import { legal } from "./icons/legal.mjs";
import {
  contractJunctions, estateJunctions, helpJunctions, hrJunctions, projectJunctions,
  publicityJunctions, siteJunctions, studioJunctions, surveyJunctions, writingJunctions,
} from "./icons/junctions.mjs";
import { axisArrows, boxArrows, cellMoves, listMoves, panelMoves, slantedArrows } from "./icons/crossings.mjs";
import { cargoNotes, cautionSigns, gatheringSigns, hazardMarks, protectiveGear, sortedBins } from "./icons/notices.mjs";
import { skies } from "./icons/skies.mjs";
import { cameraHeights, cameraMoves, clipLengths, compositions, gradientKinds, lightWays, shotSizes } from "./icons/cinematics.mjs";
import { halfDays, pageSetups, planSymbols, roomFacings, textTurns } from "./icons/plans.mjs";
import {
  careDoublets, codeDoublets, cursorDoublets, identityDoublets, labDoublets, orgDoublets, ratingDoublets, releaseDoublets, repairDoublets, routeDoublets,
  routerDoublets, sealDoublets, visibilityDoublets, waveDoublets,
} from "./icons/doublets.mjs";
import { ageLimits, fractions, halfHours, mapMarks, moonPhases, planetSigns, playingCards, romanNumerals } from "./icons/almanac.mjs";
import { kanjiDays, kanjiNumbers, kanjiSigns, katakana } from "./icons/syllabary.mjs";
import { characterKeys, circledLetters, circledNumbers, functionKeys, headingLevels, keycaps, shortSigns, speedLimits, squaredLetters, squaredNumbers, twoDigitNumbers } from "./icons/lettered.mjs";
import { leisure } from "./icons/leisure.mjs";
import { living } from "./icons/living.mjs";
import { logistics } from "./icons/logistics.mjs";
import { marketing } from "./icons/marketing.mjs";
import { math } from "./icons/math.mjs";
import { media } from "./icons/media.mjs";
import { beverages, desserts, mains } from "./icons/menu.mjs";
import { messages } from "./icons/messages.mjs";
import { ml } from "./icons/ml.mjs";
import { moves } from "./icons/moves.mjs";
import { athletePoses, postures } from "./icons/postures.mjs";
import { nature } from "./icons/nature.mjs";
import {
  clockHours, clothesSizes, datedCalendars, discounts, floorSigns, languages, months, paperSizes, rankMedals, roomLayouts, weekdays,
} from "./icons/numbered.mjs";
import { childcare, eldercare, grooming, household, learning, teamwork } from "./icons/nurture.mjs";
import { cityObjects, gearObjects, kitchenObjects, roomObjects, toyObjects, wearObjects } from "./icons/objects.mjs";
import { contracts, housing, staffing } from "./icons/office.mjs";
import { accounts, deployment } from "./icons/operations.mjs";
import { athletics, outdoors } from "./icons/outdoors.mjs";
import {
  clinicPairs, codePairs, deskPairs, devicePairs, formPairs, giftPairs, ideaPairs, lessonPairs, mailPairs, modelPairs, palettePairs, parcelPairs,
  petPairs, promptPairs, slidePairs, songPairs, storePairs, tripPairs,
} from "./icons/pairs.mjs";
import { breadboardParts, circuitMarks, deskGear } from "./icons/bench.mjs";
import { bloodTypes, focalLengths, garmentSizes, gradeLetters, labelSizes, levelNumbers, resolutions, stepNumbers } from "./icons/gradations.mjs";
import { canvasControls, drafts } from "./icons/intervals.mjs";
import { shopfront, tableService, travelDesk } from "./icons/concierge.mjs";
import { screenMoves, workboard } from "./icons/workboard.mjs";
import { cleanerPower, easierUse, fingerMoves, fortunes, shoreAndRidge } from "./icons/fringes.mjs";
import { bodyLog, clinicVisit } from "./icons/wellbeing.mjs";
import { cashier, salesFloor } from "./icons/countinghouse.mjs";
import { cityDesk, learningLog, schoolLife } from "./icons/schoolday.mjs";
import { nodeWork, speechWork, trainingWork } from "./icons/nodework.mjs";
import { serverCare, soundCraft } from "./icons/soundbooth.mjs";
import { fieldWork, homeFittings, shopWork, warehouseWork } from "./icons/loadingbay.mjs";
import { evacuationLevels, matchFlow, questFlow, statusEffects } from "./icons/statusfx.mjs";
import { contractCare, peopleOps, propertyDesk } from "./icons/frontoffice.mjs";
import { regionFlags } from "./icons/countries.mjs";
import { elementSymbols } from "./icons/elements.mjs";
import { measureUnits } from "./icons/units.mjs";
import { greekLetters, kanjiPlaces, kanjiStates, kanjiThings } from "./icons/signary.mjs";
import { bookkeeping, chartroom, physics, pressroom } from "./icons/bookkeeping.mjs";
import { guidedTours, hotlines, lostItems, orderSlips, recycled, rentals } from "./icons/dispatches.mjs";
import { ceremonies, roadScenes, symptoms } from "./icons/milestones.mjs";
import { contractTopics, histories, jobTopics, selections, soundscapes } from "./icons/briefs.mjs";
import { keepsakes, streetside } from "./icons/curiosities.mjs";
import { agentWork, finePoints, lensWork, phoneMatters } from "./icons/bureau.mjs";
import { dealings, plotMatters } from "./icons/homestead.mjs";
import { attendance, staffTerms } from "./icons/personnel.mjs";
import { civilForms, clinicDesks, roomPlates, subjectNotes } from "./icons/chambers.mjs";
import { farmTerms, reliefWork, shopFloor, wardTerms } from "./icons/fieldnotes.mjs";
import { examTerms, journeyTerms, shoppingTerms, systemTerms } from "./icons/errands.mjs";
import { audienceTerms, calendarFeasts, dailyLife, dealStages, homeTroubles } from "./icons/everyday.mjs";
import { contestTerms, cookingSteps, heatLevels, matterStates, scoreMarks } from "./icons/lessons.mjs";
import { battleTerms, garments, guildSigns, roadShapes, solidTerms } from "./icons/expeditions.mjs";
import { comicEffects, retouchTerms, shotFrames, styleSwatches } from "./icons/imagery.mjs";
import { answerTerms, learningTerms, manuscriptTerms } from "./icons/reasoning.mjs";
import { clauseTerms, estateTerms, workRules } from "./icons/covenants.mjs";
import { childcareTerms, memorials, petCare, platformTerms } from "./icons/stewardship.mjs";
import { bookmaking, clinicTerms, freightTerms, lineTerms } from "./icons/consignments.mjs";
import { channelTerms, planningTerms, revenueTerms, virtualTerms } from "./icons/ventures.mjs";
import { accessTerms, buildWork, skyTerms } from "./icons/groundwork.mjs";
import { widgetry } from "./icons/widgetry.mjs";
import { civicTerms, hazardTerms, terminalTerms, weatherTerms } from "./icons/bulletins.mjs";
import { gardenChores, houseChores, refreshments } from "./icons/chores.mjs";
import { distributions, functionSigns, laurels, polyhedra, topologies } from "./icons/structures.mjs";
import { carFittings, cornerStyles, diagonalChevrons, doubleCorners, innerShadows, pinnedCells } from "./icons/rudiments.mjs";
import { anglingTerms, lessonSubjects, patentTerms, railwayJobs, salonTreatments, sightseeing, theaterTerms, treatmentTerms } from "./icons/vocations.mjs";
import { chemistryTerms, houseFittings, saasTerms } from "./icons/subscriptions.mjs";
import { deliverables, engagementTerms, modelingTerms } from "./icons/consulting.mjs";
import { contractKinds, propertyTerms, staffMilestones } from "./icons/tenures.mjs";
import { editTouches, generationUpkeep, photoThemes, writingKinds } from "./icons/imagecraft.mjs";
import { earthMatters, sportEvents, subtleFaces } from "./icons/moods.mjs";
import { keyLegends, relations, shaftArrows, shares } from "./icons/bearings.mjs";
import { contractFlow, employmentTerms, housingTerms, progressTerms, trafficTerms, visualTerms } from "./icons/workstreams.mjs";
import { careTerms, ledgerTerms, schoolTerms, storeNotices } from "./icons/backoffice.mjs";
import { intelligenceTerms, operationTerms } from "./icons/systems.mjs";
import { drawingSheets, hobbies, tripTerms } from "./icons/pastimes.mjs";
import { fieldDay, homeErrands, labConcepts, publicSystems, ruralWork } from "./icons/civics.mjs";
import { carBodies, carServices, healthHabits, lodgings } from "./icons/motors.mjs";
import { branchTerms, companyTies, eateryTerms, fundStates, pictureTasks, spotTerms, storageStates } from "./icons/linkages.mjs";
import { dayParts, networkTerms, shopTerms, streamTerms } from "./icons/routines.mjs";
import { homeThings, oldThings } from "./icons/bricabrac.mjs";
import { contactTerms, customs, officeSteps } from "./icons/formalities.mjs";
import { agreementWork, drawingWork, shootingWork, trackWork, wordingWork } from "./icons/craftwork.mjs";
import { finePlots, mathTerms, printWork, raceTerms } from "./icons/plots.mjs";
import { drinkTerms, handSigns, producerTerms, recordTerms, spaceTerms, tallyTerms } from "./icons/gleanings.mjs";
import { deliveryTerms, screenTerms, servingTerms, speechTerms } from "./icons/voicelab.mjs";
import { classroomTerms, kitchenPrep, outingTerms, wellnessHabits } from "./icons/daybook.mjs";
import { cargoTerms, ceremonyTerms, garmentTerms, moneyErrands, petErrands, plantTerms, reliefTerms } from "./icons/logbook.mjs";
import { bondTerms, choreTerms, deskDuties, gamingTerms, infantTerms, matchTerms, musicWork, observationTerms } from "./icons/passages.mjs";
import { currencyMoves, easings, gridChores, hexagonLetters, unreadCounts } from "./icons/counters.mjs";
import { benchTools, presenceStates, replyWords, skyWords, townPlaces } from "./icons/statuses.mjs";
import { lifeNouns, roleNouns, siteNouns, studyNouns } from "./icons/lexicon.mjs";
import { cameraKit, dealTerms, hiringPapers, inkWork, listingWork, patrolWords } from "./icons/mainstays.mjs";
import { barnLife, boardMatches, coffeeWork, expressRides, pipeTroubles } from "./icons/sidelines.mjs";
import { motionRig, solidWork, surfaceLooks } from "./icons/solids.mjs";
import { beatMaking, mixingDesk, soundEffects } from "./icons/soundlab.mjs";
import { adminTerms, codeTerms, mapTerms, storeTerms } from "./icons/workbench.mjs";
import { callRoom, clinicDesk, dashSigns, gridTools, homeControl, questTerms, studentDesk, tradingDesk } from "./icons/platforms.mjs";
import { figureMarks, noteMarks, sheetMarks } from "./icons/signets.mjs";
import { learningWords, readyKits, rideWords, setDays, shopLabels, talkSettings, tasteWords } from "./icons/senses.mjs";
import { carryingGear, homeGadgets, oldMachines } from "./icons/contraptions.mjs";
import { avatarStates, budgetStates, deviceStates, metricStates, planningStates, reviewStates, vectorStates, vitalStates, warehouseStates, widgetStates } from "./icons/backbone.mjs";
import { boardStates, couponStates, flowStates, lensStates, mixerStates, surveyStates, thumbnailStates } from "./icons/staples.mjs";
import { bearingStates, buildStates, curveStates, diagramStates, drawnStates, formulaStates, identityStates, labStates, rescueStates, shapeStates, treeShapes } from "./icons/fixtures.mjs";
import { bottleStates, peakStates, sailStates, swordStates, weatherGear } from "./icons/worksite.mjs";
import { branchStates, outletStates, screenPieces, seaStates, signStates, wordStates } from "./icons/keystones.mjs";
import { pumpStates, skyStates, toriiStates, treatStates, treeStates, turbineStates } from "./icons/mainframe.mjs";
import { chorePieces, diceStates, flowerStates, heavenStates, jewelStates, loafStates, planeStates } from "./icons/trinkets.mjs";
import { oddments } from "./icons/oddments.mjs";
import { boxTransits, finePrint } from "./icons/transits.mjs";
import { fieldAnimals, morePlants, skyScenes } from "./icons/naturalist.mjs";
import { photoFinish, renderControls, wordCraft } from "./icons/darkroom.mjs";
import { contractMatters, estateMatters, staffMatters, videoMatters } from "./icons/deskwork.mjs";
import { moreDrinks, moreSweets, tableTools } from "./icons/confections.mjs";
import { arena, cityBlocks, toyShelf } from "./icons/playroom.mjs";
import { homeware, sciencePieces, toolchest } from "./icons/toolchest.mjs";
import { activeFigures, dailyFigures } from "./icons/figures.mjs";
import { deviceMotions, fingerCounts, heritage } from "./icons/heritage.mjs";
import { blossoms, orchard, utilities } from "./icons/orchard.mjs";
import { groomingGear, hairstyles, panoramas, readability } from "./icons/panorama.mjs";
import { pen } from "./icons/pen.mjs";
import { contentPositions, dashedShapes, flowCharts, gitStates, graphShapes, screenSplits, sideSpacing, strokeShapes, windowMoves } from "./icons/panels.mjs";
import { people } from "./icons/people.mjs";
import { photo } from "./icons/photo.mjs";
import { places } from "./icons/places.mjs";
import { plants } from "./icons/plants.mjs";
import { produce } from "./icons/produce.mjs";
import { project } from "./icons/project.mjs";
import { quest } from "./icons/quest.mjs";
import { roles } from "./icons/roles.mjs";
import { safety } from "./icons/safety.mjs";
import { accounting, selling } from "./icons/salesroom.mjs";
import { schedule } from "./icons/schedule.mjs";
import { science } from "./icons/science.mjs";
import { access, inputParts, pageTemplates } from "./icons/screens.mjs";
import { seasons } from "./icons/seasons.mjs";
import { security } from "./icons/security.mjs";
import { bodySigns, diningNotices, publicPapers, schoolEvents, transitNotices } from "./icons/services.mjs";
import { filmSet, photoSet } from "./icons/shooting.mjs";
import { social } from "./icons/social.mjs";
import { contractDesk, estateDesk, peopleDesk, photoCraft } from "./icons/specialty.mjs";
import { sports } from "./icons/sports.mjs";
import { stage } from "./icons/stage.mjs";
import { stationery } from "./icons/stationery.mjs";
import { studioPhoto, studioVideo } from "./icons/studio.mjs";
import { sweets } from "./icons/sweets.mjs";
import { moreStopped, notAllowed, stoppedTools } from "./icons/switches.mjs";
import { lifeStops, rideStops, screenStops, tradeStops, workStops } from "./icons/restraints.mjs";
import { bans, closures } from "./icons/bans.mjs";
import { chartGaps, hookGaps, placeGaps, tableGaps } from "./icons/gaps.mjs";
import { homeTrios, mealTrios, recordTrios, workTrios } from "./icons/trios.mjs";
import { boxedChevrons, currencyBadges, currencyNotes, currencyReceipts, evenGrids, genderSigns, mouseButtons, reservedPanels } from "./icons/remnants.mjs";
import { chessPieces, mathSigns, typeSigns, zodiac } from "./icons/symbols.mjs";
import {
  agreementTerms, buildingTerms, cameraTerms, carTerms, computeTerms, filmTerms, generalTerms, generationTerms, medicalTerms, modelTerms, moneyTerms, officeTerms, playTerms, salesTerms,
} from "./icons/terms.mjs";
import { daytime, forecast, landforms } from "./icons/terrain.mjs";
import { textgen } from "./icons/textgen.mjs";
import {
  categoryTags, championships, cloudServices, deliveries, favorites, memberCards, parcels, readLater, roundButtons, shoppingBags, sortedWaste, timesFor, videoGenres,
} from "./icons/tableaux.mjs";
import { boardExtras, calendarExtras, chatExtras, deviceExtras, sceneExtras, stoppedExtras } from "./icons/extras.mjs";
import { layerShapes, responseSpeed, tokenWork } from "./icons/mechanisms.mjs";
import { achievements, habits, preferences, storefronts } from "./icons/vessels.mjs";
import { formulaMarks, japaneseTyping, punctuationMarks } from "./icons/notations.mjs";
import { landRules, movingHomes, staffSystems } from "./icons/premises.mjs";
import { finishing, sceneChanges, soundCuts } from "./icons/splices.mjs";
import { surfaceParts, tabKinds, windowKinds } from "./icons/surfaces.mjs";
import { fittedTools, gardenBuilds, movingGates } from "./icons/landmarks.mjs";
import { generated, licences, photoSubjects, recognized } from "./icons/studies.mjs";
import { applications, classes, costs, insured, locks, newsTopics, notifications, repairs, sales, swaps } from "./icons/affairs.mjs";
import { assisted, cautions, chargings, cleanings, headings, powered, stocks, temperatureOf } from "./icons/upkeep.mjs";
import { circuitSymbols, connectors, factoryParts } from "./icons/schematics.mjs";
import { accessModes, harvestWork, landscapes, townObjects, waterGear } from "./icons/locales.mjs";
import { clubs, collectibles, cultivations, exhibitions, festivals, liveStreams, manufacturing, playings, presents, rankings, wishes } from "./icons/occasions.mjs";
import { digitPlaces, openedGoods, smallScenes } from "./icons/sundries.mjs";
import { unreadMarks } from "./icons/unread.mjs";
import { tools } from "./icons/tools.mjs";
import { town } from "./icons/town.mjs";
import { disasters, tradeTools, waterSports } from "./icons/trades.mjs";
import { japanese, patterns, playground } from "./icons/traditions.mjs";
import { traffic } from "./icons/traffic.mjs";
import { travel } from "./icons/travel.mjs";
import { treats } from "./icons/treats.mjs";
import { remedies, soundworks, trips } from "./icons/trips.mjs";
import { typography } from "./icons/typography.mjs";
import { uikit } from "./icons/uikit.mjs";
import { bugPairs, contactPairs, paperPairs, screenPairs, teamPairs, timePairs, wandPairs } from "./icons/unions.mjs";
import { utensils } from "./icons/utensils.mjs";
import { circuitParts, contests, deskTools, sceneries } from "./icons/varieties.mjs";
import { civic, vehicles, venues } from "./icons/vehicles.mjs";
import { video } from "./icons/video.mjs";
import { wafu } from "./icons/wafu.mjs";
import { bones, clinicWards, treatments } from "./icons/wards.mjs";
import { cardSuits, funThings, handyWares, moreInstruments, musicSigns, scienceKit } from "./icons/wares.mjs";
import { wear } from "./icons/wear.mjs";
import { wildlife } from "./icons/wildlife.mjs";
import { workplaceEstate, workplaceHr, workplaceLegal } from "./icons/workplace.mjs";
import { finalize } from "./parts.mjs";

// 分類ごとに組を並べる。{ ...a, ...b } と合体させると、同じ名前が黙って上書きされて重複検査に出ない
const CATEGORIES = {
  "ペンと描画": [pen, vectorStates, inkWork, drawingWork, drawingTools, penWork, strokeSizes, palettePairs, makingCouplings],
  "写真編集": [photo, curveStates, lensStates, mixerStates, cameraKit, pictureTasks, shootingWork, photoThemes, lensWork, studioPhoto, photoFinish, focalLengths,photography, photoSet, photoCraft, shutterTimers, apertureValues, exposureSteps, shotSizes, cameraHeights, lightWays, compositions, cameraTerms, photoCombos, flashDuets, photoSubjects],
  "画像編集": [image, solidWork, surfaceLooks, motionRig, visualTerms, editTouches, retouchTerms, comicEffects, retouching, visuals, selectionTools, imageCraft, aspectRatios, gradientKinds, imageCombos, layerCombos, maskTandems, cropPairings, dropperDuets, finishing, selections],
  "動画編集": [video, boardStates, thumbnailStates, setDays, streamTerms, trackWork, easings, channelTerms, studioVideo, videoMatters, resolutions, editing,filmSet, videoWork, filmTerms, cameraMoves, clipLengths, moreQualities, moreFrameRates, clipCombos, studioJunctions, footageCouplings, cutDuets, videoGenres, sceneChanges, soundCuts],
  "画像生成": [imagegen, generationUpkeep, styleSwatches, shotFrames, renderControls, nodeWork, generation,imageStudio, generationCraft, generationTerms, seedDuets, generated],
  "文章生成": [textgen, wordStates, wordingWork, writingKinds, manuscriptTerms, answerTerms, wordCraft,composing, textStudio, promptWork, promptPairs, writingJunctions, quotePairings],
  "AI 開発": [ml, learningWords, servingTerms, intelligenceTerms, modelingTerms, learningTerms, aiwork, agentWork, modelWork, trainingWork, speechWork,modelTerms, robotCombos, modelPairs, wandPairs, resourceCouplings, materialTandems, tokenWork, layerShapes, responseSpeed, recognized, assisted],
  "文字組み": [typography, sheetMarks, printWork, bookmaking, typeSigns, typeCraft, headingLevels, readingDirections, caretMoves, textTurns, letterPairings, punctuationMarks, japaneseTyping],
  "契約と法務": [legal, dealTerms, agreementWork, contractFlow, contractKinds, patentTerms, clauseTerms, workplaceLegal, finePoints, contractMatters, contractCare, contracts,lawdesk, contractWork, contractDesk, agreementTerms, contractCombos, contractJunctions, policyCouplings, sealDoublets, lawPairings, termsDuets, contractTopics],
  "人事と働き方": [hr, presenceStates, hiringPapers, employmentTerms, staffMilestones, workRules, workplaceHr, attendance, staffTerms, staffMatters, peopleOps, staffing,talent, peopleWork, peopleDesk, officeTerms, jobCombos, deskPairs, hrJunctions, staffTandems, orgDoublets, growthDuets, halfDays, staffSystems, licences, jobTopics],
  "不動産と住まい": [estate, listingWork, housingTerms, propertyTerms, estateTerms, workplaceEstate, dealings, plotMatters, estateMatters, propertyDesk, housing,homesite, estateWork, estateDesk, roomLayouts, buildingTerms, planSymbols, roomFacings, estateCombos, estateJunctions, landTandems, homePairings, renewalDuets, houseFeatures, landRules, movingHomes],
  "枠と記号": [framedMarks, monitorMarks, phoneMarks, chatMarks, shieldMarks, scanTargets, tallyMarks],
  "文字の印と数字": [shortSigns, hexagonLetters, unreadCounts, generalTerms, measureUnits, circledNumbers, twoDigitNumbers, squaredNumbers, circledLetters, squaredLetters, romanNumerals, ageLimits, languages],
  "オフと禁止": [stoppedTools, moreStopped, screenStops, workStops, lifeStops, tradeStops, rideStops, closures, notAllowed, bans, stoppedExtras, featureStops],
  "漢字とかな": [kanjiSigns, kanjiPlaces, kanjiStates, kanjiThings, kanjiDays, kanjiNumbers, katakana],
  "キーボードのキー": [keycaps, functionKeys, characterKeys],
  "丸いボタン": [roundButtons],
  "操作と入力": [controls, mouseButtons, boxedChevrons, themedSearches, screenPairs, sortingTandems, preferences],
  "指とカーソル": [gestures, handSigns, cursorDoublets, fingerCounts, deviceMotions, fingerMoves],
  "矢印と方向": [arrows, shaftArrows, diagonalChevrons, doubleCorners, slantedArrows, arrowForms, arrowSets, boxArrows, boxTransits, axisArrows],
  "段階の表示": [levels, shares, lightLevels, clockHours, halfHours, floorSigns, rankMedals, stepNumbers, levelNumbers, gradeLetters],
  "画面の部品": [interfaces, screenPieces, widgetStates, adminTerms, screenTerms, relations, keyLegends, widgetry, uikit, drafts, canvasControls, screenMoves, inputParts,inputFields, formPairs, siteJunctions, webPages, tabKinds, surfaceParts, unreadMarks, digitPlaces],
  "画面の配置": [layout, pinnedCells, innerShadows, cornerStyles, arranging, finePrint,pageTemplates, screenSplits, sideSpacing, contentPositions, borderSides, galleryViews, windowMoves, flexLayouts, itemSpreads, insetWindows, panelMoves, reservedPanels, evenGrids, cellMoves, listMoves, windowKinds],
  "見やすさと使いやすさ": [access, talkSettings, accessModes, readability, easierUse],
  "音と映像": [media, beatMaking, mixingDesk, soundEffects, speechTerms, playbackSteps, fineSpeeds, audioCombos, waveDoublets, liveStreams, soundscapes],
  "楽器と音楽": [instruments, noteMarks, musicWork, scoreMarks, moreInstruments, musicSigns, stage, soundworks, soundCraft, songPairs],
  "機器と接続": [device, deviceStates, storageStates, gadgets, oddments,systems, deviceCombos, devicePairs, wifiStrength, batteryStates, batteryPercents, pointingGear, gearTandems, routerDoublets, mediaPairings, phoneUses, screenUses, cloudServices, deviceExtras, powered, chargings],
  "認証と安全": [security, identityStates, accessTerms, safety, accounts, accountFeatures, guardCombos, visibilityDoublets, identityDoublets, secretPairings, cookieDuets, coveredThings, locks],
  "反応とやり取り": [social, drawnStates, reviewStates, bondTerms, audienceTerms, publicLife, chatFeatures, socialCombos, ratingDoublets, offerings, mindsets, favorites, rankings, wishes],
  "連絡と通話": [messages, planeStates, replyWords, contactTerms, phoneMatters,messageCombos, mailPairs, contactPairs, helpJunctions, chatTopics, chatExtras, notifications, newsTopics],
  "書類と作業": [files, deskDuties, pageSetups, writingFeatures, documentCombos, paperPairs, surveyJunctions, themedFiles, surveyBoards, recordTrios, readLater],
  "ファイルとフォルダ": [folders, themedFolders, fileFormats, folderCombos],
  "文房具と事務用品": [stationery, pressroom,deskTools, paperSizes, storagePairings, deskGear],
  "日時と予定": [schedule, planningTerms, timeZones, days, datedCalendars, weekdays, months, eventDays, clockCombos, timePairs, timesFor, calendarExtras, histories],
  "開発とデータ": [dev, branchStates, buildStates, diagramStates, treeShapes, flowStates, codeTerms, deliveryTerms, gridChores, branchTerms, networkTerms, operationTerms, topologies, virtualTerms, lineTerms, platformTerms, systemTerms,infra, serverCare, deployment,engineering, dataFlow, webCalls, webResults, valueTypes, computeTerms, dataCombos, codePairs, bugPairs, gitStates, releaseDoublets],
  "グラフと分析": [charts, metricStates, gridTools, finePlots, tallyTerms, distributions, chartForms, analysisCharts, flowCharts, graphShapes, chartCombos, tableCombos, pieDuets, chartGaps, hookGaps],
  "数学と図形": [math, formulaStates, shapeStates, figureMarks, mathTerms, polyhedra, functionSigns, solidTerms, mathSigns, building, dashedShapes, strokeShapes, formulaMarks, fractions, greekLetters],
  "会議と進行管理": [project, planningStates, callRoom, officeSteps, progressTerms, deliverables, engagementTerms, workboard,planning, teamwork, ideaPairs, slidePairs, projectJunctions, workTrios, boardExtras],
  "宣伝と営業": [marketing, couponStates, surveyStates, companyTies, shopTerms, trafficTerms, saasTerms, revenueTerms, dealStages, selling, salesTerms, publicityJunctions, postCouplings, aimDuets],
  "窓口と貸し借り": [hotlines, orderSlips, rentals, lostItems, recycled, guidedTours],
  "会計と資産": [finance, budgetStates, tradingDesk, moneyErrands, currencyMoves, fundStates, ledgerTerms, accounting, bookkeeping,quarters, moneyTerms, moneyPairings, costs, insured],
  "お金と買い物": [commerce, shopLabels, storeTerms, storeNotices, shoppingTerms,shopfront, salesFloor, cashier, moneySigns,currencyBadges, currencyNotes, currencyReceipts, currencyCodes, discounts, priceTags, shoppingFeatures, shopCombos, storePairs, giftPairs, memberPairings, categoryTags, shoppingBags, memberCards, sales, swaps, presents],
  "在庫と配送": [logistics, warehouseStates, cargoTerms, freightTerms, warehouseWork, cargoNotes,truckCombos, parcelPairs, codeDoublets, parcels, deliveries, stocks],
  "表情と人": [people, avatarStates, subtleFaces, genderSigns, emotions, moods, clubs],
  "役割と職業": [roles, roleNouns, callings, workers, personCombos, teamPairs],
  "動きと姿勢": [moves, postures, athletePoses, dailyFigures, activeFigures],
  "国と地域": [regionFlags],
  "移動と旅行": [travel, signStates, bearingStates, rideWords, mapTerms, expressRides, outingTerms, spotTerms, tripTerms, railwayJobs, sightseeing, terminalTerms, journeyTerms,journey, travelDesk, wayfinding, chartroom, mapMarks, turnGuides, seatPostures, trips, transitNotices, placeCombos, tripPairs, rideCouplings, routeDoublets, mapPins, numberedPins, themedTickets, headings],
  "道路と働く車": [traffic, pumpStates, sailStates, dashSigns, carBodies, carServices, carFittings, roadScenes, roadShapes, speedLimits, roadWarnings, vehicles, carParts, carClimate, airflows, carTerms, carCombos],
  "建物と施設": [places, townPlaces, siteNouns, lodgings, town, streetside, roomPlates, cityBlocks,lodges, venues, cityObjects, purposeBuildings, buildingCouplings, facilitySigns, storefronts, movingGates, exhibitions],
  "役所と手続き": [publicPapers, publicSystems, civicTerms, civilForms, townObjects, cityDesk, applications],
  "季節と行事": [seasons, customs, memorials, calendarFeasts, ceremonies, parties, extras, civic, partyPairings, festivals],
  "食事と食材": [food, loafStates, tasteWords, eateryTerms, refreshments, dishes, tableService,pantry, mains, diningNotices, diningCouplings, cafeTandems, mealTrios, tableGaps],
  "果物と野菜": [produce, harvest, orchard],
  "菓子と飲み物": [treats, treatStates, bottleStates, coffeeWork, drinkTerms, sweets, desserts, beverages, moreSweets, moreDrinks],
  "調理道具": [cooking, kitchenPrep, cookingSteps, heatLevels, utensils, kitchenObjects, tableTools],
  "服と身だしなみ": [fashion, jewelStates, garmentTerms, garments, wear, wearObjects, clothesSizes, clothesCouplings, garmentSizes, labelSizes],
  "美容と手入れ": [beauty, salonTreatments, grooming, groomingGear, hairstyles],
  "健康と医療": [health, rescueStates, vitalStates, clinicDesk, wellnessHabits, healthHabits, careTerms, treatmentTerms, clinicTerms, wardTerms, clinicDesks, clinic, bloodTypes, clinicVisit, bodyLog, medicalTerms,clinicWards, treatments, wellness, remedies, bodySigns, clinicPairs, toothCouplings, careDoublets, healthPairings, habits],
  "体と介護、子育て": [body, infantTerms, childcareTerms, symptoms, bones, childcare, eldercare, babyCouplings],
  "暮らしと家電": [living, outletStates, homeControl, pipeTroubles, barnLife, choreTerms, dayParts, homeErrands, houseChores, dailyLife, homeTroubles, homeTech, homeFittings,lampCouplings, appliancePairings, homeTrios, placeGaps, sortedWaste, cleanings, temperatureOf],
  "家具と日用品": [homeGoods, chorePieces, homeGadgets, oldMachines, carryingGear, homeThings, houseFittings, household, furnishings, roomObjects, homeware, keepsakes],
  "工具と工事": [tools, benchTools, drawingSheets, buildWork, tradeTools, toolchest, gearObjects,repairDoublets, repairs],
  "災害と事故": [disasters, readyKits, reliefTerms, hazardTerms, reliefWork, accidents, evacuationLevels,emergencies, hazardMarks, cautionSigns, protectiveGear, gatheringSigns, cautions],
  "学校と学び": [campus, studentDesk, classroomTerms, schoolTerms, lessonSubjects, learning, examTerms, subjectNotes, schoolEvents, schoolLife, learningLog,bookCombos, themedBooks, lessonPairs, classes],
  "元素記号": [elementSymbols],
  "学びと科学": [science, labStates, observationTerms, studyNouns, labConcepts, chemistryTerms, matterStates, laboratory, scienceKit, physics, sciencePieces, labDoublets],
  "電子部品と回路": [electronics, circuitParts, circuitSymbols, connectors, circuitMarks, breadboardParts],
  "スポーツ": [sports, raceTerms, matchTerms, fieldDay, sportEvents, laurels, contestTerms, athletics, matchFlow, arena, waterSports,snowAndWater, iceGear, contests, championships],
  "海と山の遊び": [outdoors, seaStates, anglingTerms, outdoorGoods, waterGear, shoreAndRidge],
  "遊びと催し": [leisure, diceStates, boardMatches, ceremonyTerms, hobbies, theaterTerms, skyTerms, toyShelf, chessPieces,cardSuits, playingCards, playground, toyObjects, funThings, collectibles],
  "ゲームと冒険": [fantasy, swordStates, questTerms, gamingTerms, guildSigns, battleTerms, quest, questFlow, statusEffects,gameButtons, playTerms, achievements, playings],
  "星座と占い": [zodiac, planetSigns, moonPhases, fortunes],
  "和の道具と文化": [wafu, toriiStates, japanese, patterns, heritage],
  "動物": [animals, petErrands, petCare, wildlife, creatures, moreAnimals, fieldAnimals, petPairs],
  "植物": [plants, flowerStates, treeStates, gardenChores, gardening, plantCouplings, blossoms, morePlants],
  "天気と自然": [nature, heavenStates, skyStates, weatherGear, spaceTerms, skyWords, weatherTerms, forecast, skies, skyScenes,daytime, temperatures, cosmos, sceneExtras],
  "身の回りのいろいろ": [everyday, patrolWords, recordTerms, lifeNouns, oldThings, handyItems, handyWares, naturalThings, openedGoods, smallScenes, fittedTools],
  "地形と景色": [landforms, peakStates, sceneries, gardenBuilds, landscapes, panoramas],
  "農業と漁業": [farming, producerTerms, ruralWork, farmTerms, farmwork, fieldWork,harvestWork, cultivations],
  "工場とものづくり": [factory, plantTerms, shopFloor, machinery, shopWork,factoryParts, manufacturing],
  "エネルギーと環境": [energy, turbineStates, earthMatters, greenEnergy, sortedBins, energyPairings, utilities, cleanerPower],
};

export const ICONS = Object.entries(CATEGORIES).flatMap(([category, groups]) =>
  groups.flatMap(Object.entries).map(([name, [label, off, on, body, expands = false]]) => ({
    name,
    category,
    label,
    off,
    on,
    attr: expands ? "aria-expanded" : "aria-pressed",
    ...finalize(name, body),
  })),
);
